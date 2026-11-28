const fs=require('node:fs');
const ts=require('typescript');
const rowsModule={};
new Function('exports',ts.transpileModule(fs.readFileSync('lib/trek-translations.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(rowsModule);
const {rows,dictionaries}=rowsModule;
const keys=new Set(Object.keys(dictionaries.en));
if(keys.size!==rows.length)throw Error('Duplicate translation keys');
for(const row of rows)if(row.length!==5||row.some(value=>!value.trim()))throw Error('Incomplete translation: '+row[0]);
const permitted=new Set(['Shared Morocco','Erg Zahar.','km','Imagery © Esri, Vantor, Earthstar Geographics, GIS User Community']);
for(const name of ['JourneyPreview','TrekItinerary','DesertRouteMap','TrekPlanning']){
 const path='components/'+name+'.tsx',source=fs.readFileSync(path,'utf8');
 const ast=ts.createSourceFile(path,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 function visit(node){
  if(ts.isJsxText(node)){const text=node.text.replace(/\s+/g,' ').trim();if(text&&/[a-z]/i.test(text)&&!permitted.has(text))throw Error('Untranslated visible text: '+text);}
  if(ts.isCallExpression(node)&&node.expression.getText(ast)==='t'&&ts.isStringLiteral(node.arguments[0])&&!keys.has(node.arguments[0].text))throw Error('Missing translation: '+node.arguments[0].text);
  if(ts.isPropertyAssignment(node)&&['title','text','end','alt','label','detail'].includes(node.name.getText(ast))&&ts.isStringLiteral(node.initializer)&&!keys.has(node.initializer.text))throw Error('Untranslated data: '+node.initializer.text);
  if(ts.isTemplateHead(node)&&/^Night /.test(node.text))throw Error('Untranslated night label');
  ts.forEachChild(node,visit);
 }
 visit(ast);
}
console.log(`PASS: ${keys.size} complete entries in English, French, German, Spanish and Italian`);
