const messages = [
"Connecting to secure server...",
"Bypassing firewall...",
"Accessing encrypted files...",
"Downloading secret data...",
"Injecting malware...",
"Access granted...",
"System compromised...",
"Welcome Hacker 😎"
];

let i = 0;

function typeMessage(){
    if(i < messages.length){
        let div = document.createElement("div");
        div.textContent = messages[i];
        document.getElementById("terminal").appendChild(div);
        i++;
        setTimeout(typeMessage, 1500);
    }
}

typeMessage();