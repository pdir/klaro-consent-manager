var klaroConfig = {
    testing: !1,
    elementID: 'klaro',
    storageMethod: 'localStorage',
    cookieName: 'klaro',
    htmlTexts: !0,
    cookieDomain: '.example.com',
    cookieExpiresAfterDays: 30,
    noticeAsModal: !1,
    default: !0,
    mustConsent: !1,
    acceptAll: !0,
    hideDeclineAll: !1,
    hideLearnMore: !1,
    translations: {
        'zz': {
            'privacyPolicyUrl': 'datenschutz.html',
            'consentNotice': {'description': '<p><strong>Cookie settings</strong></p><p>We use cookies to optimally design our websites for you and to improve our offers for you. You can select which cookies you want to accept and change your selection at any time. Technically necessary cookies are also set when you select &#34;I refuse&#34;.</p>',},
            'consentModal': {'description': '<p>Here you can view and customise what information we collect about you.</p>',},
            'contextualConsent': {
                'acceptAlways': 'until revoked',
                'acceptOnce': 'one-time',
                'description': 'In which way do you want to agree to the service »{title}«?',
            },
            'purposes': {
                'analytics': {
                    'title': 'Auswertung',
                    'description': '<p>Im Rahmen ihres Websitebesuchs werden für unser Webcontrolling einige Informationen erhoben und ausgewertet, die Ihr Browser übermittelt</p>',
                },
                'security': {
                    'title': 'Sicherheit',
                    'description': '<p>Im Rahmen ihres Websitebesuchs werden für die Sicherheit unserer IT-Infrastruktur einige Informationen erhoben und ausgewertet, die z.B. zur Erkennung von SPAM-Bots oder DDoS-Angriffen genutzt werden. So können wir sicherstellen, dass Sie immer eine performante Website nutzen können.</p>',
                },
                'livechat': {
                    'title': 'Live-Chat',
                    'description': '<p>Zur Beantwortung Ihrer Fragen haben Sie die Möglichkeit unsere Live-Chat-Funktion zu nutzen. Im Chat-Dialog mit unseren Mitarbeiterinnen oder Mitarbeitern können wir Sie zu unseren Produkten und Dienstleistungen beraten.</p>',
                },
                'advertising': {
                    'title': 'Werbung',
                    'description': '<p>Auf unserer Seite wird Werbung ausgeliefert. Die Werbeplätze werden von Google Ads vermarktet. Google Ads nutzt einen Adserver, um die Werbung auszuspielen. Dabei werden von Google Nutzerprofile erstellt und Cookies abgelegt.</p>',
                },
                'styling': {
                    'title': 'Grafische Hilfsmittel',
                    'description': '<p>Auf unseren Seiten werden grafische Hilfsmittel eingebunden. Bei Laden der Hilfsmittel wird eine direkte Verbindung zwischen Ihrem Browser und dem Server hergestellt, bei dem Ihre IP-Adresse an den Anbieter gesendet wird.</p>',
                },
                'videostream': {
                    'title': 'Videostreaming und Datenverkehr',
                    'description': '<p>Auf unseren Seiten sind Inhalte wie der Videoplayer von Vimeo, Youtube und/oder Dacast eingebunden. Bei der Nutzung der Videos wird eine direkte Verbindung zwischen Ihrem Browser und dem Server hergestellt, bei dem Ihre IP-Adresse an den Anbieter gesendet wird.</p>',
                },
                'essential': {
                    'title': 'Essenzielle Cookies',
                    'description': '<p>Notwendige Cookies helfen dabei, eine Webseite nutzbar zu machen, indem sie Grundfunktionen wie Seitennavigation und Zugriff auf sichere Bereiche der Webseite ermöglichen. Die Webseite kann ohne diese Cookies nicht richtig funktionieren.</p>',
                },
                'statistics': {
                    'title': 'Besucher-Statistiken',
                    'description': '<p>Wir werden Daten in aggregierter Form über Besucher und ihre Erfahrungen auf unserer Website speichern. Wir verwenden diese Daten, um Fehler zu beheben und das Erlebnis für alle Besucher zu verbessern.</p>',
                },
                'marketing': {
                    'title': 'Marketing',
                    'description': '<p>Diese Dienste verarbeiten persönliche Daten, um Ihnen relevante Inhalte über Produkte, Dienstleistungen oder Themen zu zeigen, die Sie interessieren könnten.</p>',
                },
                'external': {
                    'title': 'Externe Medien',
                    'description': '<p>Inhalte von externen Plattformen wie YouTube Video, cleverreach (Newsletter) etc.</p>',
                },
                'audiostream': {
                    'title': 'Audio-Streaming-Dienst',
                    'description': '<p>Auf unseren Seiten sind Inhalte Audio-Streaming-Diensten eingebunden. Bei der Nutzung der Audio-Elemente wird eine direkte Verbindung zwischen Ihrem Browser und dem Server hergestellt, bei dem Ihre IP-Adresse an den Anbieter gesendet wird.</p>',
                },
                'contaoce': {
                    'title': 'Contao Elemente',
                    'description': '<p>Hier wird ein externer Dienst über ein Content Element eingebunden. Der Text der Übersetzung sollte an den entsprechenden Dienst angepasst werden.</p>',
                },
                'usability': {
                    'title': 'Benutzerfreundlichkeit',
                    'description': '<p>Wir verwenden auf unserer Webseite eine Vorlesefunktion. Der Besucher der Website kann den Vorleseservice mit einem Klick auf die Vorlese-Schaltfläche aktivieren.</p>',
                },
            },
        }, 'de': {
            'privacyPolicyUrl': 'datenschutz.html',
            'consentNotice': {'description': '<p><strong>Cookie-Einstellungen</strong></p><p>Wir setzen Cookies ein, um unsere Webseiten optimal für Sie zu gestalten und unsere Angebote für Sie zu verbessern. Sie können auswählen, welche Cookies Sie zulassen wollen, sowie Ihre Auswahl jederzeit ändern. Technisch notwendige Cookies werden auch bei der Auswahl von &#34;Ich lehne ab&#34; gesetzt.</p>',},
            'consentModal': {'description': '<p>Hier können Sie einsehen und anpassen, welche Information wir über Sie sammeln.</p>',},
            'contextualConsent': {
                'acceptAlways': 'bis auf Widerruf',
                'acceptOnce': 'einmalig',
                'description': 'Auf welche Weise möchten Sie dem Dienst »{title}« zustimmen?',
            },
            'purposes': {
                'analytics': {
                    'title': 'Auswertung',
                    'description': '<p>Im Rahmen ihres Websitebesuchs werden für unser Webcontrolling einige Informationen erhoben und ausgewertet, die Ihr Browser übermittelt</p>',
                },
                'security': {
                    'title': 'Sicherheit',
                    'description': '<p>Im Rahmen ihres Websitebesuchs werden für die Sicherheit unserer IT-Infrastruktur einige Informationen erhoben und ausgewertet, die z.B. zur Erkennung von SPAM-Bots oder DDoS-Angriffen genutzt werden. So können wir sicherstellen, dass Sie immer eine performante Website nutzen können.</p>',
                },
                'livechat': {
                    'title': 'Live-Chat',
                    'description': '<p>Zur Beantwortung Ihrer Fragen haben Sie die Möglichkeit unsere Live-Chat-Funktion zu nutzen. Im Chat-Dialog mit unseren Mitarbeiterinnen oder Mitarbeitern können wir Sie zu unseren Produkten und Dienstleistungen beraten.</p>',
                },
                'advertising': {
                    'title': 'Werbung',
                    'description': '<p>Auf unserer Seite wird Werbung ausgeliefert. Die Werbeplätze werden von Google Ads vermarktet. Google Ads nutzt einen Adserver, um die Werbung auszuspielen. Dabei werden von Google Nutzerprofile erstellt und Cookies abgelegt.</p>',
                },
                'styling': {
                    'title': 'Grafische Hilfsmittel',
                    'description': '<p>Auf unseren Seiten werden grafische Hilfsmittel eingebunden. Bei Laden der Hilfsmittel wird eine direkte Verbindung zwischen Ihrem Browser und dem Server hergestellt, bei dem Ihre IP-Adresse an den Anbieter gesendet wird.</p>',
                },
                'videostream': {
                    'title': 'Videostreaming und Datenverkehr',
                    'description': '<p>Auf unseren Seiten sind Inhalte wie der Videoplayer von Vimeo, Youtube und/oder Dacast eingebunden. Bei der Nutzung der Videos wird eine direkte Verbindung zwischen Ihrem Browser und dem Server hergestellt, bei dem Ihre IP-Adresse an den Anbieter gesendet wird.</p>',
                },
                'essential': {
                    'title': 'Essenzielle Cookies',
                    'description': '<p>Notwendige Cookies helfen dabei, eine Webseite nutzbar zu machen, indem sie Grundfunktionen wie Seitennavigation und Zugriff auf sichere Bereiche der Webseite ermöglichen. Die Webseite kann ohne diese Cookies nicht richtig funktionieren.</p>',
                },
                'statistics': {
                    'title': 'Besucher-Statistiken',
                    'description': '<p>Wir werden Daten in aggregierter Form über Besucher und ihre Erfahrungen auf unserer Website speichern. Wir verwenden diese Daten, um Fehler zu beheben und das Erlebnis für alle Besucher zu verbessern.</p>',
                },
                'marketing': {
                    'title': 'Marketing',
                    'description': '<p>Diese Dienste verarbeiten persönliche Daten, um Ihnen relevante Inhalte über Produkte, Dienstleistungen oder Themen zu zeigen, die Sie interessieren könnten.</p>',
                },
                'external': {
                    'title': 'Externe Medien',
                    'description': '<p>Inhalte von externen Plattformen wie YouTube Video, cleverreach (Newsletter) etc.</p>',
                },
                'audiostream': {
                    'title': 'Audio-Streaming-Dienst',
                    'description': '<p>Auf unseren Seiten sind Inhalte Audio-Streaming-Diensten eingebunden. Bei der Nutzung der Audio-Elemente wird eine direkte Verbindung zwischen Ihrem Browser und dem Server hergestellt, bei dem Ihre IP-Adresse an den Anbieter gesendet wird.</p>',
                },
                'contaoce': {
                    'title': 'Contao Elemente',
                    'description': '<p>Hier wird ein externer Dienst über ein Content Element eingebunden. Der Text der Übersetzung sollte an den entsprechenden Dienst angepasst werden.</p>',
                },
                'usability': {
                    'title': 'Benutzerfreundlichkeit',
                    'description': '<p>Wir verwenden auf unserer Webseite eine Vorlesefunktion. Der Besucher der Website kann den Vorleseservice mit einem Klick auf die Vorlese-Schaltfläche aktivieren.</p>',
                },
            },
        },
    },
    services: [{
        name: 'google-analytics',
        default: !1,
        translations: {'de': {description: '<p>Google Analytics ist ein Webanalysedienst mit dessen Hilfe Ihr Nutzungsverhalten auf unserer Webseite analysiert wird. Es wird die Nutzung der Website ausgewertet und es werden Reporte über Aktivitäten auf der Webseite erstellt.</p>',},},
        purposes: ['analytics'],
        cookies: [/^_ga&#40;_.*&#41;?/],
        callback: function (consent, service) {
        },
        required: !1,
        optOut: !1,
        onlyOnce: !1,
        contextualConsentOnly: !1,
        onAccept: `
            
        `,
        onInit: `
            
        `,
        onDecline: `
            
        `,
        vars: {}
    }, {
        name: 'google-tag-manager',
        default: !1,
        translations: {'de': {description: '<p>Der Google Tag Manager erfasst Daten auf unserer Webseite und leitet diese an die angebundenen Analyse-Tools weiter (Am besten Dienste aufzählen). Mit der Analyse dieser Daten können wir unsere Webseite verbessern und ihnen passende Produkte anbieten.</p>',},},
        purposes: ['statistics'],
        cookies: [],
        callback: function (consent, service) {
        },
        required: !1,
        optOut: !1,
        onlyOnce: !1,
        contextualConsentOnly: !1,
        onAccept: `
            
        `,
        onInit: `
            
        `,
        onDecline: `
            
        `,
        vars: {}
    }, {
        name: 'linkedin-insight-tag',
        default: !1,
        translations: {'de': {description: '',},},
        purposes: ['marketing'],
        cookies: [],
        callback: function (consent, service) {
        },
        required: !1,
        optOut: !1,
        onlyOnce: !1,
        contextualConsentOnly: !1,
        onAccept: `
            
        `,
        onInit: `
            
        `,
        onDecline: `
            
        `,
        vars: {}
    },],
    callback: function (consent, service) {
    },
    poweredBy: 'https://pdir.de/consent/'
}
