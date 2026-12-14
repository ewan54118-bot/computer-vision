importScripts('algorithms.js','studio-algorithms.js');
self.onmessage=event=>{const {job,key}=event.data;try{const start=performance.now(),result=StudioAlgorithms.run(job);self.postMessage({key,result:{...result,time:performance.now()-start}});}catch(error){self.postMessage({key,error:error.message});}};
