mergeInto(LibraryManager.library, {
    SpeakWeb: function (strPointer, languageCodeStrPtr) 
    {       
        var str = UTF8ToString(strPointer);
        var lang = UTF8ToString(languageCodeStrPtr);

        var msg = new SpeechSynthesisUtterance(str);
        msg.lang = lang || 'en-US';
        msg.volume = 1;
        msg.rate = 1;
        msg.pitch = 1.5;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(msg);
    },

    CancelSpeakWeb: function() {
        window.speechSynthesis.cancel();
    },

    IsSpeakingWeb: function() {
        return (window.speechSynthesis.speaking || window.speechSynthesis.pending);
    }
});
