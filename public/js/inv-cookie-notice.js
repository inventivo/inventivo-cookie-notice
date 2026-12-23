/* global Cookies, invcookienoticeoptions */
jQuery(document).ready(function($) {
    'use strict';

    var options = invcookienoticeoptions;

    if (Cookies.get('inv-cookie-pop') != 1) {
        var duration = parseInt(options.cookieduration, 10);
        var $popup = $('<div class="inv-cookie-pop"></div>');
        var $text = $('<p class="firstcol"></p>').text(options.domain + ' ' + options.cookietext + ' ');
        var $button = $('<button type="button" class="button" id="accept-cookie"></button>').text(options.buttontext);

        if (options.privacylinktext) {
            var link = document.createElement('a');
            link.className = 'privacy-link';
            link.href = options.privacylink;
            link.textContent = options.privacylinktext;

            // The server already filters the link, this is the second barrier.
            if (/^(https?|mailto|tel):$/.test(link.protocol)) {
                $text.append(link);
            }
        }

        $popup.css({
            color: options.cookietextcolor,
            background: 'linear-gradient(292deg,' + options.backgroundcolor + ' 0%,' + options.backgroundcolor2 + ' 35%,' + options.backgroundcolor3 + ' 100%)'
        });

        if (options.alignment == 'fullwidth') {
            $popup.css('border-radius', options.layerradius);
        }

        $button.css({
            'border-radius': options.buttonradius,
            'background-color': options.buttoncolor,
            color: options.buttontextcolor
        });

        $popup.append($text, $('<p class="secondcol"></p>').append($button));
        $('body').prepend($popup);

        $button.on('click', function () {
            Cookies.set('inv-cookie-pop', '1', { expires: duration > 0 ? duration : 365 });
            $popup.remove();
        });
    }
});
