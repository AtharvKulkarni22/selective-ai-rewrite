/* Pure text operations shared with the browser tests. No API output becomes HTML. */
(function (root) {
  'use strict';
  const Core = {
    replaceSpan(text, start, end, replacement) {
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start >= end || end > text.length || !Core.validBoundary(text,start) || !Core.validBoundary(text,end)) throw new Error('Invalid selection');
      return text.slice(0, start) + replacement + text.slice(end);
    },
    validBoundary(text,index) { return Number.isInteger(index)&&index>=0&&index<=text.length&&!(index>0&&index<text.length&&/[\uD800-\uDBFF]/.test(text[index-1])&&/[\uDC00-\uDFFF]/.test(text[index])); },
    codePointIndex(text, utf16Index) { return [...text.slice(0, utf16Index)].length; },
    tokenize(text) { return text.match(/\s+|[\p{L}\p{N}_]+|[^\s]/gu) || []; },
    diff(before, after) {
      const a = Core.tokenize(before), b = Core.tokenize(after);
      // Bound memory and CPU for long selections; fall back to whole-span emphasis.
      if (a.length * b.length > 300000 || a.length + b.length > 20000) return [{type:'delete', text:before}, {type:'insert', text:after}];
      const dp = Array.from({length:a.length + 1}, () => new Uint16Array(b.length + 1));
      for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? 1 + dp[i+1][j+1] : Math.max(dp[i+1][j], dp[i][j+1]);
      let i=0, j=0; const out=[];
      const add = (type,text) => { const last=out[out.length-1]; if(last && last.type===type) last.text+=text; else out.push({type,text}); };
      while(i<a.length || j<b.length) {
        if(i<a.length && j<b.length && a[i]===b[j]) {add('equal',a[i]);i++;j++;}
        else if(j<b.length && (i===a.length || dp[i][j+1]>=dp[i+1][j])) {add('insert',b[j]);j++;}
        else {add('delete',a[i]);i++;}
      }
      return out;
    }
  };
  root.RewriteCore=Core;
  if(typeof module!=='undefined') module.exports=Core;
})(typeof window!=='undefined' ? window : globalThis);
