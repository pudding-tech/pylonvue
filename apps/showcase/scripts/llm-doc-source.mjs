import path from 'node:path';
import ts from 'typescript';

// Read static documentation data without executing example or component code.
export function readDocSource(content, filename = 'documentation.vue') {
    const script = content.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i)?.[1] || '';
    const source = ts.createSourceFile(filename + '.js', script, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    const imports = new Map();
    const values = {};

    function read(node) {
        if (!node) return undefined;
        if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
        if (ts.isIdentifier(node)) return node.text;
        if (ts.isArrayLiteralExpression(node)) return node.elements.map(read);

        if (ts.isObjectLiteralExpression(node)) {
            return Object.fromEntries(node.properties.filter(ts.isPropertyAssignment).map((property) => [property.name.text, read(property.initializer)]));
        }

        return undefined;
    }

    for (const statement of source.statements) {
        if (ts.isImportDeclaration(statement) && statement.importClause?.name) imports.set(statement.importClause.name.text, statement.moduleSpecifier.text);

        if (ts.isVariableStatement(statement)) {
            for (const declaration of statement.declarationList.declarations) {
                if (ts.isIdentifier(declaration.name)) values[declaration.name.text] = read(declaration.initializer);
            }
        }

        if (!ts.isExportAssignment(statement) || !ts.isObjectLiteralExpression(statement.expression)) continue;
        const data = statement.expression.properties.find((property) => property.name?.text === 'data');
        const returned = data?.body?.statements.find(ts.isReturnStatement);

        Object.assign(values, read(returned?.expression));
    }

    return { imports, values };
}

export function getDocSections(content, filename, showcaseDir) {
    const { imports, values } = readDocSource(content, filename);

    function flatten(sections) {
        return (sections || []).flatMap((section) => {
            const imported = imports.get(section.component);
            const componentPath = imported?.startsWith('@/') ? path.resolve(showcaseDir, imported.slice(2)) : imported?.startsWith('.') ? path.resolve(path.dirname(filename), imported) : undefined;

            return [{ id: section.id, label: section.label, description: section.description || '', componentPath }, ...flatten(section.children)];
        });
    }

    return flatten(values.docs);
}

export function getDocExamples(content, filename) {
    const { values } = readDocSource(content, filename);
    const references = [...content.matchAll(/<DocSectionCode\b[^>]*\s:code="([\w]+)"/g)].map((match) => match[1]);
    const examples = {};

    for (const reference of [...new Set(references)]) {
        const code = values[reference];

        if (!code || typeof code !== 'object') continue;

        for (const key of ['basic', 'options', 'composition', 'data']) {
            if (typeof code[key] !== 'string' || !code[key].trim()) continue;
            const example = code[key].trim();

            examples[key] = examples[key] ? examples[key] + '\n\n' + example : example;
        }
    }

    return Object.keys(examples).length ? examples : null;
}
