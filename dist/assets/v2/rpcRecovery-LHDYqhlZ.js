const c=new Set;function n(){c.forEach(e=>{e()})}function o(e){return c.add(e),()=>{c.delete(e)}}export{n,o as s};
