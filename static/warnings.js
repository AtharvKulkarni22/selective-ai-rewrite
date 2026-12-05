(function(root){'use strict';
 const normalize=s=>s.normalize('NFC');
 // A lexical check, not a semantic or factual verifier. Preserve multiplicity.
 const numeric=/[+-]?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:\s*%|\s*(?:mg|kg|km|mL|GB|USD)\b)?/giu;
 function values(s){return (s.match(numeric)||[]).map(x=>x.replace(/\s+/g,'').replace(/,/g,''));}
 function counts(items){const m=new Map();for(const v of items)m.set(v,(m.get(v)||0)+1);return m;}
 function difference(a,b){const m=counts(b);return a.filter(v=>{const n=m.get(v)||0;if(n){m.set(v,n-1);return false;}return true;});}
 function occurrences(s,t){return normalize(s).split(normalize(t)).length-1;}
 const dates=/\b(?:\d{1,4}[-/]\d{1,2}[-/]\d{1,4}|(?:January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)(?:\s+\d{1,2}(?:,?\s+\d{4})?)?)\b/gi;
 function dateValues(s){return (s.match(dates)||[]).map(v=>v.toLowerCase().replace(/\s+/g,' '));}
 function check(before,after,terms=[]){const a=values(before),b=values(after),removed=difference(a,b),added=difference(b,a),out=[];
 if(removed.length||added.length)out.push({kind:'number',message:`Numeric or date details changed. Removed: ${removed.join(', ')||'none'}. Added: ${added.join(', ')||'none'}.`});
 const da=difference(dateValues(before),dateValues(after)),db=difference(dateValues(after),dateValues(before));if(da.length||db.length)out.push({kind:'date',message:`Date or day wording changed. Removed: ${da.join(', ')||'none'}. Added: ${db.join(', ')||'none'}.`});
 for(const t of new Set(terms.filter(Boolean))){const n=occurrences(before,t),m=occurrences(after,t);if(n>0&&m!==n)out.push({kind:'protected',message:`Protected text “${t}” occurred ${n} time(s) before and ${m} after.`});}
 return out;}
 function parse(s){return [...new Set(s.split(/[,\n]/).map(t=>t.trim()).filter(Boolean))].slice(0,20).map(t=>t.slice(0,100));}
 const api={check,parse,values};root.RewriteWarnings=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
