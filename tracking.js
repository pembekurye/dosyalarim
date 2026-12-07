(function() {
    function getPage() {
        return window.location.pathname;
    }

    function send() {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', '/Pembebabasiker06/track.php', true);
        xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
        xhr.send('page=' + encodeURIComponent(getPage()));
    }

    send();
    setInterval(send, 1000);
})();
