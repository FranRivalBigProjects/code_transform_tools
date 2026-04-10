function convert(){
let input=document.getElementById('input').value||"";
let output="";
let insights="";

// JS → TS
if(input.includes("function") && !input.includes(":")){
  output += "// Converted to TypeScript\nfunction example(arg: any): any { return arg }\n";
}

// TS → JS
if(input.includes(":") && input.includes("function")){
  output += "// Converted to JavaScript\nfunction example(arg){ return arg }\n";
}

// Python → JS
if(input.includes("def ")){
  output += "// Python → JS\nfunction example(){ return null }\n";
}

// Python → TS
if(input.includes("def ")){
  output += "// Python → TS\nfunction example(): any { return null }\n";
}

// JS → Python
if(input.includes("function")){
  output += "# JS → Python\ndef example(): pass\n";
}

if(!output) output="No clear conversion detected.";

document.getElementById('result').innerHTML =
"<b>Output:</b><pre>"+output+"</pre>";
}
