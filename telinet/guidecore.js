function getcurpath() {
    let fullurl = window.location.toString();
    urlbox = fullurl.split("#");
    let cururl = urlbox[1];
    return cururl;
}

function addguide() {
    channelbox.innerHTML = "";
    const channels = getwebchannels();
    const chdb = getchinfo();
    const sched = getschedule();
    const slotIndex = getCurrentSlot();

    for (let i = 0; i < channels.length; i++) {
        if (channels[i] == "index.html" || channels[i] == "index4.html") {
            console.log("Dummy channel skipped");
        } else {
            let programTitle = sched[i][slotIndex];

            if (programTitle.length > 32) {
                programTitle = programTitle.substring(0, 32) + "...";
            }

            let rowHTML = '<tr>' +
                '<td class="channamebox"><a style="color: black; width: 6%; max-height: 48px;" href="' + channels[i] + '">' + i + '<br>' + chdb[i][0] + '</a></td>' +
                '<td class="chandescbox" style="width: 94%; border-left: solid 2px #98a1ac;">' +
                    '<a class="navico" style="color: inherit; display: block; width: 100%; height: 48px;" href="' + channels[i] + '">' + programTitle + '</a>' +
                '</td>' +
            '</tr>';

            channelbox.innerHTML += rowHTML;
        }
    }
}

function getCurrentSlot() {
    const now = new Date();
    return (now.getHours() * 2) + (now.getMinutes() >= 30 ? 1 : 0);
}
