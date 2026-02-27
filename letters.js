function openLetter(type) {

    const popup = document.getElementById("popup");
    const image = document.getElementById("letterImage");
    const text = document.getElementById("letterText");
    const likeBtn = document.getElementById("likeBtn");
    const gallery = document.getElementById("mediaGallery");

    popup.style.display = "flex";

    // Reset
    image.style.display = "block";
    gallery.innerHTML = "";
    text.innerText = "";
    likeBtn.innerHTML = "🤍 Like";
    likeBtn.classList.remove("liked");

    if (type === "sad") {
        image.src = "images/letters/sad.jpeg";
        text.innerText = "alee melii jaan kaa hua bcche ko mere ....mere dil ko vooo q udas hai bccha mera 99% chances to mujhse jhagde hone se ya toh mere kuch faltu harkato ki vajah se hota hai i know ...but  bubuu yrrr m chotii huh na tujhse kitni 365+365+365=1,095 itne din ki choti huh maf krna chahiye na yr tujhe smjha k pyar se bol na ...smjhjaugi m gussa th mt kr itn pyri si toh huh m....NAD 1% chance koi or reason se udas hai toh ...->If you are feeling sad right now... even the darkest nights end with sunrise. You are stronger than you think. be strong my babyy💋🤍";
    }

    if (type === "miss") {
        image.src = "images/letters/miss.jpg";
        text.innerText = "yahi huh ji mela bccha apke pas hi or thode din ki bat hai sbr kroo,,,fir hum sath  honge hmesha k liye in sha allah AAMEEN ,,pyara bccha hai na bubuu tu meraa ,,tere ps hi hoti huh hmesha mayuus nh hona lbhi miss krk ...mujhe accha lgta hai jb tu miss krta ..fir tu mayus udas type rhega oh acha nhi lgega na bacche..i lovee youuu meli jaanu 🫂🫀💋🥺.....->If you miss me... just know I am always thinking of you too. Distance never weakens real connection. 💫";
    }

    if (type === "proud") {
        image.src = "images/letters/proud.jpg";
        text.innerText = "haa meri jaan maine kaha tha na tumkhud pr ek din proud feel kroge ...mujhe hmesha tum pr proud hai bacche ...jis tareeke se tu krha hai sb ..itni struggle krk allah tujhe zarur kamiyabi dege,,aise hi khudpr bharosa rkhk krte rho ,,,u'll be mine successfull man 💋🥺(in my eyes u r alredy)->If you feel proud today, you deserve it. Every small step matters. I am so proud of you. ✨";
    }

    if (type === "angry") {
        image.src = "images/letters/angry.jpg";
        text.innerText = " are ky hua zuubduuu...q gussa hai reason mai hu ya fir ghr vle ...dekh if m huh th tujhe gusa h hon chahiye , q ki m toh teri huh na purii buubuuu..choti si toh bacchi huh teri mai ,,,tu gussa krega toh ro dugi na m ..(mujhse nh honeka and nhi krneka ha gussa )meli jaanu hai tu pyari sii🫀💋.....and koi reason se ho toh [chor na yrr bubuu q dusro ka sochna hum dono hai na bs ek dusre ka sochte unko bhad me janede che nh hai koi bh dost tere thik hai leave it ] If you're angry or upset... breathe slowly. Feel it, but don’t let it steal your peace. 🤍";
    }

    if (type === "lonely") {
        image.src = "images/letters/lonely.jpg";
        text.innerText = "beta kbhi bh akela mt smjhna hudko smjha ky ..nh th ek kaan k niche lagake smjhaugi k M HUH ZINDA  nh hai akela tu thik hai ..yha pyar se kuch nhi bolugi tujhe 👊🏻::->If you feel lonely, remember someone somewhere cares deeply about you. You are never truly alone. 🤍";
    }

    if (type === "doubt") {
        image.src = "images/letters/doubt.jpg";
        text.innerText = "bacche mere itn aage toh agya hai ..imagine kr khudko ..kaise tha phle ..kuch nh krta tha or kuch tha bh nhi krneko ,,allah ka shukr hai abhi atleast hai krneko ,,sikhneko kuch aise khud pr doubt nh krna ..allah ne diya hai na sath abhi tk ,,denge vhi aage tk bharosa rkh thik hai I'M WITH UH BABE💋!!!If you're doubting yourself, remember how far you've already come. You are capable of more than you know. 🌙";
    }

    if (type === "motivation") {
        image.src = "images/letters/motivation.jpg";
        text.innerText = "babuuu tu itna kuch krliya abhi tk ,,kyhua ,,haa,,hota hai kbhi kbhi self doubt ,,krpauga ya nh aise vaise ..but bcche tu mera strong bccha hai tujhe mujhe leke ana hai apne ghr in sb socho me depress hoke mt beth faltu me ,...tu krskta i know im 100% sure tu krlega ...fltu sochne se acha hai or mehnt kro allah kamiyabi denge zrur denge🙃🥺::->If you need motivation, take this as your sign. Keep going. Even small progress counts. 🚀";
    }

    if (type === "seeMe") {
        image.style.display = "none";
        text.innerText = "";
        gallery.innerHTML = `
            <img src="images/letters/img1.jpeg">
            <img src="images/letters/img2.jpeg">
            <img src="images/letters/img3.jpeg">
            <img src="images/letters/img4.jpeg">
            <img src="images/letters/img5.jpeg">
            <img src="images/letters/img6.jpeg">
            <img src="images/letters/img7.jpeg">
            <img src="images/letters/img8.jpeg">
            <img src="images/letters/img9.jpeg">
            <video controls>
                <source src="images/letters/video1.mp4" type="video/mp4">
            </video>
            <img src="images/letters/img10.jpeg">
            <img src="images/letters/img11.jpeg">
            <img src="images/letters/img12.jpeg">
            <img src="images/letters/img13.jpeg">
            <img src="images/letters/img14.jpeg">
            <img src="images/letters/img15.jpeg">
            <img src="images/letters/img16.jpeg">
            <img src="images/letters/img17.jpeg">
            <img src="images/letters/img18.jpeg">
            <video controls>
                <source src="images/letters/video2.mp4" type="video/mp4">
            </video>
              <img src="images/letters/img19.jpeg">
            <img src="images/letters/img20.jpeg">
            <img src="images/letters/img21.jpeg">
            <img src="images/letters/img22.jpeg">
          <img src="images/letters/img23.jpeg">
          <img src="images/letters/img24.jpeg">
          <img src="images/letters/img25.jpeg">
            <img src="images/letters/img26.jpeg">
              <img src="images/letters/img27.jpeg">
        `;
    }
}

function closeLetter() {
    document.getElementById("popup").style.display = "none";
}

function toggleLike() {
    const btn = document.getElementById("likeBtn");

    if (btn.innerHTML === "🤍 Like") {
        btn.innerHTML = "❤️ Liked";
        btn.classList.add("liked");
    } else {
        btn.innerHTML = "🤍 Like";
        btn.classList.remove("liked");
    }
}
function goHome(){
    window.location.href = "home.html";
}