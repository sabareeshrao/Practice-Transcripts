window.SPRING_EVOLUTION=(function makeModel(d,s,t){
 const paths=Object.keys(d.manifest),steps=d.events,byId=new Map(),fileStart=new Map(),firstBlock=new Map();
 for(const [path,f] of Object.entries(d.manifest))for(const b of f.blocks)byId.set(path+"#L"+b.start+"-L"+b.end,{...b,path});
 steps.forEach((id,i)=>{if(id.startsWith("file:"))fileStart.set(id.slice(5),i+1);else{const b=byId.get(id);if(!firstBlock.has(b.path))firstBlock.set(b.path,i+1)}});
 function logical(path){if(!path)return "";if(path.includes("/08-plain-spring/")){const base=path.split("/").at(-1),root="spring-boot/projects/demo-spring/";if(base==="pom.xml")return root+"pom.xml";if(base==="spring.xml")return root+"src/main/resources/spring.xml";if(base.endsWith(".java"))return root+"src/main/java/com/telusko/"+base;return path.replace("/08-plain-spring/","/demo-spring/")}if(!path.endsWith(".java")){if(path.includes("/05-web-demo/"))return path.replace("/05-web-demo/","/web-demo/");if(path.includes("/06-di-demo/"))return path.replace("/06-di-demo/","/my-app/");if(path.includes("/07-autowire/"))return path.replace("/07-autowire/","/my-app/history/autowire/");return path}const name=path.split("/").at(-1);if(path.includes("/05-web-demo/"))return "spring-boot/projects/web-demo/src/main/java/com/telusko/demoapp/"+name;if(path.includes("/06-di-demo/")||path.includes("/07-autowire/"))return "spring-boot/projects/my-app/src/main/java/com/telusko/myapp/"+name;return path}
 const groups=new Map();for(const p of paths){const k=logical(p);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p)}for(const arr of groups.values())arr.sort((a,b)=>fileStart.get(a)-fileStart.get(b));
 function previous(path){const arr=groups.get(logical(path))||[];return arr[arr.indexOf(path)-1]||null}
 function current(at){const result=new Map();for(const [k,arr] of groups){for(const p of arr){if(firstBlock.get(p)<=at||(!result.has(k)&&fileStart.get(p)<=at))result.set(k,p)}}return result}
 function priorText(path,at){const p=previous(path);return p&&firstBlock.get(p)<=at?s[p].text:""}
 function pending(path,at){return !!previous(path)&&fileStart.get(path)<=at&&firstBlock.get(path)>at}
 function diff(before,after){const split=v=>v?v.replace(/\n$/,"").split("\n"):[],a=split(before),b=split(after),dp=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);let i=0,j=0,res=[];while(i<a.length||j<b.length){if(i<a.length&&j<b.length&&a[i]===b[j]){res.push({kind:"same",text:a[i],old:i+1,new:j+1});i++;j++}else if(j===b.length||(i<a.length&&dp[i+1][j]>=dp[i][j+1])){res.push({kind:"del",text:a[i],old:i+1});i++}else{res.push({kind:"add",text:b[j],new:j+1});j++}}return res}
 function project(path){if(!path)return "course";if(path.includes("/08-plain-spring/")||path.includes("/demo-spring/"))return "xml";if(path.includes("/05-web-demo/")||path.includes("/05-boot/")||path.includes("/projects/web-demo/"))return "web";if(path.includes("/06-di-demo/")||path.includes("/07-autowire/")||path.includes("/projects/my-app/"))return "di";return "course"}
 function projectAt(at){for(let i=at-1;i>=0;i--){const id=steps[i];const p=id.startsWith("file:")?id.slice(5):byId.get(id)?.path;const pr=project(p);if(pr!=="course")return pr}return "course"}
 function runtime(at){const pr=projectAt(at),cur=current(at),code={};for(const [key,p] of cur){if(project(key)===pr&&(/\.java$|\.xml$/.test(p))&&firstBlock.get(p)<=at)code[key.split("/").at(-1)]=s[p].text}
 const result={project:pr,beans:[],dependency:"",selected:"",status:"",container:"not introduced",mode:"",main:false};
 if(pr==="course"){result.status="Conceptual lesson — no application started";return result}
 
 if(pr==="xml"){
  const main=code["App.java"]||"",dev=code["Dev.java"]||"",cfg=code["spring.xml"],pom=code["pom.xml"]||"";
  result.main=!!main;result.mode="Plain Spring · XML configuration";result.container="Explicit classpath context";result.beanValues={};result.activeDev="";result.age=null;result.links=[];
  if(!main){result.status="Project setup; no App yet";return result}
  if(/new Dev\(\)/.test(main)&&!main.includes("ClassPathXmlApplicationContext")){result.status="Manual Dev outside Spring container";result.selected="manual Dev";result.container="Not used";return result}
  if(!pom.includes("spring-context")){result.status="Spring dependency not installed";return result}
  if(main.includes("new ClassPathXmlApplicationContext()")){result.status="BeanFactory not initialized";return result}
  if(cfg===undefined){result.status="Classpath resource spring.xml missing";return result}
  if(!cfg.trim()){result.status="XML parsing failure: premature end of file";return result}
  if(cfg.includes("exact character unknown")||/^\s*\?/.test(cfg)){result.status="XML parsing failure: malformed pasted header";return result}
  if(!cfg.includes('xmlns="http://www.springframework.org/schema/beans"')){result.status="XML validation failure: beans declaration missing";return result}
  for(const match of cfg.matchAll(/<bean\s+id="([^"]+)"\s+class="([^"]+)"(?:\s*\/>|\s*>([\s\S]*?)<\/bean>)/g)){
    const [,name,cl,body=""]=match,type=cl.split(".").at(-1),val=body.match(/(?:property|constructor-arg)[^>]*value="(\d+)"/)?.[1],ref=body.match(/(?:property|constructor-arg)[^>]*ref="([^"]+)"/)?.[1],style=body.includes("constructor-arg")?"constructor":body.includes("property")?"setter":"";
    result.beans.push({name,type,primary:false,style,ref});if(type==="Dev"){const initial=Number(dev.match(/\bint age\s*=\s*(\d+)/)?.[1]||0);result.beanValues[name]=val!==undefined?Number(val):initial;if(ref)result.links.push({from:name,to:ref,style})}
  }
  const active=main.split("\n").filter(x=>!x.trim().startsWith("//")).join("\n"),lookup=active.match(/getBean\("([^"]+)"\)/)?.[1]||(active.includes("getBean(Dev.class)")?"dev":"");result.activeDev=lookup;
  if(lookup&&!result.beans.some(b=>b.name===lookup)){result.status="Bean lookup fails: "+lookup+" not found";return result}
  if(/\bobj\.age\b/.test(active)&&/\bprivate int age\b/.test(dev)){result.status="Compile-time failure: age has private access";return result}
  const bad=result.beans.find(b=>b.type==="Dev"&&b.ref&&b.style==="setter"&&!dev.includes("setLaptop("));if(bad){result.status="Bean creation failure: laptop property not writable";result.dependency="Laptop";return result}
  if(!lookup){result.status=result.beans.length+" eager singleton bean"+(result.beans.length===1?"":"s")+" configured";return result}
  const selected=result.beans.find(b=>b.name===lookup);const assignment=active.match(/obj\.age\s*=\s*(\d+)/)||active.match(/obj\.setAge\((\d+)\)/);if(assignment)result.beanValues[lookup]=Number(assignment[1]);
  if(/System\.out\.println\(obj\.(?:age|getAge\(\))\)/.test(active)){result.age=result.beanValues[lookup];result.selected=lookup;result.status=lookup+".age = "+result.age+(selected.style?" · "+selected.style+" value injection":"");return result}
  if(active.includes("obj.build()")&&dev.split("\n").some(x=>x.trim()==="laptop.compile();")){result.dependency="Laptop";if(!selected.ref){result.status="NullPointerException: laptop reference not wired";return result}result.selected=selected.ref;result.status="Laptop reference injected via "+selected.style;return result}
  result.selected=lookup;result.status="XML-managed "+lookup+" bean resolves";return result
 }

 if(pr==="web"){result.main=!!code["DemoAppApplication.java"];result.container=result.main?"Configured by SpringApplication.run":"Project setup";if(code["Hello.java"]?.includes("@RestController"))result.beans.push({name:"hello",type:"Hello",primary:false});result.status=result.beans.length?"Root mapping configured; embedded Tomcat when launched":"No root controller registered yet";result.mode="Web application";return result}
 const main=code["MyAppApplication.java"]||"",dev=code["Dev.java"]||"",lap=code["Laptop.java"]||"",desk=code["Desktop.java"]||"";
 result.main=!!main;result.container=main.includes("SpringApplication.run")?"Configured by SpringApplication.run":"Project setup";result.mode="Non-web application";
 for(const [name,text] of [["dev",dev],["laptop",lap],["desktop",desk]])if(/^\s*@Component\b/m.test(text))result.beans.push({name,type:name[0].toUpperCase()+name.slice(1),primary:/^\s*@Primary\b/m.test(text),computer:/implements Computer\b/.test(text)});
 if(!main){result.status="No application entry point yet";return result}
 if(/Dev obj\s*;/.test(main)){result.status="Compile-time failure: obj uninitialized";return result}
 if(/Dev obj\s*=\s*null/.test(main)){result.status="NullPointerException at obj.build()";return result}
 if(/new Dev\(/.test(main)){result.status="Manual Dev outside Spring container";result.selected="manual Dev";return result}
 if(main.includes("getBean(Dev.class)")&&!result.beans.some(b=>b.name==="dev")){result.status="Dev bean missing: lookup fails";return result}
 if(!main.includes("getBean(Dev.class)")){result.status="Container startup / entry point only";return result}
 if(!dev.includes("laptop.compile()")&&!dev.includes("comp.compile()")){result.status="Dev bean resolves; build() prints project message";result.selected="dev";return result}
 result.dependency=dev.includes("Computer comp")?"Computer":"Laptop";
 if(dev.includes("new Laptop()")){result.selected="manual laptop";result.status="Laptop created outside container";return result}
 const qualifier=dev.match(/@Qualifier\("([^"]+)"\)/)?.[1];
 const injection=/@Autowired\s*(?:@Qualifier\("[^"]+"\)\s*)?private/.test(dev)?"field":/public Dev\(Laptop laptop\)/.test(dev)?"constructor":/@Autowired\s+public void setLaptop/.test(dev)?"setter":"none";
 result.mode=injection+" injection"+(qualifier?" · @Qualifier(\""+qualifier+"\")":"");
 if(injection==="none"){result.status="Null dependency: no injection point";return result}
 let candidates=result.beans.filter(b=>result.dependency==="Computer"?b.computer:b.name==="laptop");if(qualifier)candidates=candidates.filter(b=>b.name===qualifier);
 if(candidates.length===1){result.selected=candidates[0].name;result.status="One matching bean selected";return result}
 const primaries=candidates.filter(b=>b.primary);if(primaries.length===1){result.selected=primaries[0].name;result.status="Primary bean selected";return result}
 result.status=candidates.length===0?"No matching bean":primaries.length>1?"Startup failure: multiple primary beans":"Startup failure: multiple matching beans";return result
 }
 return {logical,groups,previous,current,priorText,pending,diff,project,projectAt,runtime,fileStart,firstBlock,byId}
})(window.DEEPRESEARCH_DATA,window.DEEPRESEARCH_SOURCE_PARTS,window.TRANSCRIPT_TERMINAL);window.SPRING_CATALOG={"course":"Spring 6 / Spring Boot","transcripts":[{"id":1,"file":"1 What is Spring Framework.txt","source":"https://www.youtube.com/watch?v=Zxwq3aW9ctU","status":"simulated","steps":11,"startStep":1},{"id":2,"file":"2  Project for Spring Tutorial.txt","source":"https://www.youtube.com/watch?v=Ia90r-SrKZk","status":"simulated","steps":15,"startStep":12},{"id":3,"file":"3  Prerequisite and Tools required for Spring.txt","source":"https://www.youtube.com/watch?v=6C6L3Q7nDJU","status":"simulated","steps":9,"startStep":27},{"id":4,"file":"4  IoC and DI in Spring.txt","source":"https://www.youtube.com/watch?v=5cRaQqQb14Q","status":"simulated","steps":12,"startStep":36},{"id":5,"file":"5 What is Spring Boot.txt","source":"https://www.youtube.com/watch?v=L0v_3MzC1io","status":"simulated","steps":20,"startStep":48},{"id":6,"file":"6  Dependency Injection using Spring Boot.txt","source":"https://www.youtube.com/watch?v=9EoAXpjnsxM","status":"simulated","steps":28,"startStep":68},{"id":7,"file":"7 Autowire using Spring Boot.txt","source":"https://www.youtube.com/watch?v=ET39IFffr24","status":"simulated","steps":62,"startStep":96},{"id":8,"file":"8 Spring without Boot.txt","source":"https://www.youtube.com/watch?v=42X_fDrP-Vg","status":"simulated","steps":25,"startStep":158},{"id":9,"file":"9 Spring XML Config.txt","source":"https://www.youtube.com/watch?v=fKwAU1_bn24","status":"simulated","steps":27,"startStep":183},{"id":10,"file":"10 Constructor and Setter Injection in Spring.txt","source":"https://www.youtube.com/watch?v=02Mv2lc-h-8","status":"simulated","steps":59,"startStep":210}],"steps":268,"learningBlocks":170,"terminalEvents":53,"transcriptsCompleted":10,"logicalFiles":37,"revisionDiffs":61,"architectureConnections":301,"replayEngine":"evolving-file-view-v6"};
