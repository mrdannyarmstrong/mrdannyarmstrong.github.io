function engine() {
    mainui.innerHTML = '';
    let usedvalue = []; 
    for (let i = 0; i < backend.length; i++) {
        let pick = Math.floor(Math.random() * backend.length); 
        if (usedvalue.includes(pick)) {
            console.log("already added");
            i--;
            continue; 
        }
        mainui.innerHTML += '<div class="card"><p class="creator" onclick="gotousrsrc(\'' + backend[pick][1] + '\')"><img src="https://backend-mrdannyarmstrong.github.io/vineexp/pfp/' + backend[pick][1] + '.png" alt="pfp" height="28" style="border-radius: 12px;"> ' + backend[pick][1] + '</p><video loop playsinline preload="metadata" onclick="togglePlay(this)"><source src="https://backend-mrdannyarmstrong.github.io/vineexp/vids/' + backend[pick][0] + '.mp4" type="video/mp4"></video><h2>' + backend[pick][3] + ' Loops</h2><h3>' + backend[pick][2] + '</h3><hr><img src="res/like.png" alt="Like" style="margin-left: 21px;" height="24"><img src="res/comment.png" alt="Commment" style="margin-left: 33px;" height="24"><img src="res/revine.png" alt="Reupload" style="margin-left: 26px;"  height="24"><img src="res/more.png" alt="More" style="margin-left: 25px;"  height="24"></div>';
        usedvalue.push(pick); 
    }
}

function gohomesrc() {
    findui.style.display = "none";
    homeact.style.display = "";
    homenoa.style.display = "none"
    findact.style.display = "none"
    findnoa.style.display = "";
    mainui.style.display = "";
    notui.style.display = "none"
    proui.style.display = "none"
    notact.style.display = "none"
    notnoa.style.display = ""
    prfact.style.display = "none"
    prfnoa.style.display = ""
    usrui.style.display = "none"
    usrui.innerHTML = "";
    engine();
}

function gofindsrc() {
    findui.style.display = "";
    mainui.style.display = "none";
    homeact.style.display = "none";
    homenoa.style.display = "";
    findact.style.display = "";
    resultbox.innerHTML = '';
    findnoa.style.display = "none"
    searchbox.value = ""
    notui.style.display = "none"
    proui.style.display = "none"
    notact.style.display = "none"
    notnoa.style.display = ""
    prfact.style.display = "none"
    prfnoa.style.display = ""
    usrui.style.display = "none"
    usrui.innerHTML = "";
}

function gonotsrc() {
    findui.style.display = "none";
    mainui.style.display = "none";
    homeact.style.display = "none";
    homenoa.style.display = "";
    findact.style.display = "none";
    resultbox.innerHTML = '';
    findnoa.style.display = ""
    searchbox.value = ""
    notui.style.display = ""
    proui.style.display = "none"
    notact.style.display = ""
    notnoa.style.display = "none"
    prfact.style.display = "none"
    prfnoa.style.display = ""
    usrui.style.display = "none"
    usrui.innerHTML = "";
}

function goprfsrc() {
    findui.style.display = "none";
    mainui.style.display = "none";
    homeact.style.display = "none";
    homenoa.style.display = "";
    findact.style.display = "none";
    resultbox.innerHTML = '';
    findnoa.style.display = ""
    searchbox.value = ""
    notui.style.display = "none"
    proui.style.display = ""
    notact.style.display = "none"
    notnoa.style.display = ""
    prfact.style.display = ""
    prfnoa.style.display = "none"
    usrui.style.display = "none"
    usrui.innerHTML = "";
}

function gotousrsrc(username) {
    findui.style.display = "none";
    mainui.style.display = "none";
    homeact.style.display = "none";
    homenoa.style.display = "";
    findact.style.display = "none";
    resultbox.innerHTML = '';
    findnoa.style.display = "";
    searchbox.value = "";
    notui.style.display = "none";
    proui.style.display = "none";
    notact.style.display = "none";
    notnoa.style.display = "";
    prfact.style.display = "none";
    prfnoa.style.display = "";
    usrui.style.display = "";
    usrui.innerHTML = usrui.innerHTML += '<h1><img src="https://backend-mrdannyarmstrong.github.io/vineexp/pfp/' + username + '.png" style="height: 48px; border-radius: 25px;">' + username + '</h1><center><table><tbody><tr><td><h2>???</h2><h3>Followers</h3></td><td><h2>???</h2><h3>Following</h3></td><td><h2 id="totalpost">???</h2><h3>Posts</h3></td><td><h2>???</h2><h3>Loops</h3></td><td><h2>???</h2><h3>Revine</h3></td></tr></tbody></table></center>';
    getusrvine(username)
}


function gofind() {
    let search = searchbox.value.trim().toLowerCase();
    let hasresult = 0;
    let count = 0;
    resultbox.innerHTML = '';

    for (let i = 0; i < backend.length && count < 50; i++) {
        let creator = (backend[i][1] || '').toLowerCase();
        let tags = (backend[i][4] || '').toLowerCase();

        if (search !== '' && (creator.includes(search) || tags.includes(search))) {
            resultbox.innerHTML += '<div class="card"><p class="creator"><img src="https://backend-mrdannyarmstrong.github.io/vineexp/pfp/' + creator + '.png" alt="pfp" height="28" style="border-radius: 12px;"> ' + backend[i][1] + '</p><video loop playsinline preload="metadata" onclick="togglePlay(this)"><source src="https://backend-mrdannyarmstrong.github.io/vineexp/vids/' + backend[i][0] + '.mp4" type="video/mp4"></video><h2>' + backend[i][3] + ' Loops</h2><h3>' + backend[i][2] + '</h3><hr><img src="res/like.png" alt="Like" style="margin-left: 21px;" height="24"><img src="res/comment.png" alt="Comment" style="margin-left: 33px;" height="24"><img src="res/revine.png" alt="Reupload" style="margin-left: 26px;" height="24"><img src="res/more.png" alt="More" style="margin-left: 25px;" height="24"></div>';
            hasresult = 1;
            count++;
        }
    }

    if (hasresult == 0) {
        resultbox.innerHTML = '<img src="res/empty_activity.png"><h1>No results found</h1>';
    }
}

function getusrvine(username) {
    let target = (username || '').trim().toLowerCase();
    let hasresult = 0;
    let count = 0;
    let totalvine = 0;

    for (let i = 0; i < backend.length && count < 50; i++) {
        let creator = (backend[i][1] || '').toLowerCase();

        if (target !== '' && creator === target) {
            usrui.innerHTML += '<div class="card"><p class="creator"><img src="https://backend-mrdannyarmstrong.github.io/vineexp/pfp/' + backend[i][1] + '.png" alt="pfp" height="28" style="border-radius: 12px;"> ' + backend[i][1] + '</p><video loop playsinline preload="metadata" onclick="togglePlay(this)"><source src="https://backend-mrdannyarmstrong.github.io/vineexp/vids/' + backend[i][0] + '.mp4" type="video/mp4"></video><h2>' + backend[i][3] + ' Loops</h2><h3>' + backend[i][2] + '</h3><hr><img src="res/like.png" alt="Like" style="margin-left: 21px;" height="24"><img src="res/comment.png" alt="Comment" style="margin-left: 33px;" height="24"><img src="res/revine.png" alt="Reupload" style="margin-left: 26px;" height="24"><img src="res/more.png" alt="More" style="margin-left: 25px;" height="24"></div>';
            hasresult = 1;
            totalvine += 1;
            count++;
        }
    }

    if (hasresult == 0) {
        resultbox.innerHTML = '<img src="res/empty_activity.png"><h1>No posts yet</h1>';
    }
    totalpost.textContent = totalvine
}

function togglePlay(video) {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}