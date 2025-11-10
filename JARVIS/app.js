const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

function speak(text){
    const text_speak = new SpeechSynthesisUtterance(text);

    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);
}

function wishMe(){
    let day = new Date();
    let hour = day.getHours();

    if(hour >= 0 && hour < 12){
        speak("Good Morning Shivam");
    }
    else if(hour >= 12 && hour < 17){
        speak("Good Afternoon Master");
    }
    else{
        speak("Good Evening Sir");
    }
}

window.addEventListener('load', ()=>{
    speak("Initializing JARVIS");
    wishMe();
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.interimResults = false;
recognition.continuous = false;

recognition.onresult = (event)=>{
    const transcript = event.results[0][0].transcript;
    content.textContent = transcript;
    takeCommand(transcript.toLowerCase());
}

btn.addEventListener('click', ()=>{
    content.textContent = "Listening....";
    recognition.start();
});

function takeCommand(message){

    if(message.includes("hey") || message.includes("hello")){
        speak("Hello Sir, How may I help you?");
    }

    else if(message.includes("open google")){
        speak("Opening Google");
        window.open("https://google.com", "_blank");
    }

    else if(message.includes("open youtube")){
        speak("Opening YouTube");
        window.open("https://youtube.com", "_blank");
    }

    else if(message.includes("open facebook")){
        speak("Opening Facebook");
        window.open("https://facebook.com", "_blank");
    }

    else if(message.includes("time")){
        let time = new Date().toLocaleString("en-US", { hour: "numeric", minute: "numeric" });
        speak("Current time is " + time);
    }

    else if(message.includes("date")){
        let date = new Date().toLocaleString("en-US", { month: "long", day: "numeric" });
        speak("Today's date is " + date);
    }

    else if(message.includes("calculator")){
        speak("Opening calculator");
        window.open("calculator:///");
    }

    else if(message.includes("wikipedia")){
        let search = message.replace("wikipedia", "").trim();
        window.open(`https://en.wikipedia.org/wiki/${search}`, "_blank");
        speak("Here is what I found on Wikipedia");
    }

    else if(message.includes("what is") || message.includes("who is") || message.includes("where is")){
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        speak("Here is what I found on Google about " + message);
    }

    else{
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        speak("I found some information for " + message + " on Google");
    }
}
