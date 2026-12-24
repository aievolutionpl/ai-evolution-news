"""Editorial link directory for the Virale section. External examples are not rankings."""

PLATFORMS = (
    ('TikTok', 'Sprawdź popularne hashtagi, dźwięki i filmy.', 'https://ads.tiktok.com/business/creativecenter/inspiration/popular/hashtag/pc/en'),
    ('Instagram', 'Przeglądaj Reels i szukaj przeróbek po dźwięku.', 'https://www.instagram.com/reels/'),
    ('X', 'Zobacz popularne tematy i rozmowy.', 'https://x.com/explore/tabs/trending'),
    ('Facebook', 'Zobacz rolki i wersje udostępniane na Facebooku.', 'https://www.facebook.com/reels/'),
    ('YouTube Shorts', 'Najszybciej rosnące Shortsy tygodnia (ScrollSonar).', 'https://scrollsonar.com/trends/youtube-shorts'),
    ('Know Your Meme', 'Pochodzenie memów i głosowanie na Mem Miesiąca.', 'https://knowyourmeme.com/'),
)

# Separate an illustrative post from a collection of versions of the same format.
EXAMPLES = {
    1036: ('TikTok · opowieść', 'Więcej opowieści In This Town', 'https://www.tiktok.com/search?q=in%20this%20town%20roblox'),
    1037: ('TikTok · efekt', 'Więcej wersji Boom Clap', 'https://www.tiktok.com/search?q=boom%20clap%20confetti'),
    1038: ('TikTok · dialog', 'Więcej scenek z dialogiem Doomsday', 'https://www.tiktok.com/search?q=doomsday%20you%20like%20that%20not%20really'),
    1033: ('TikTok · taniec', 'Inne wersje tańca Wassup', 'https://www.tiktok.com/search?q=jimmy%20neutron%20wassup'),
    1034: ('YouTube Shorts · ranking', 'Więcej świątecznych dekoracji ciastek', 'https://www.youtube.com/results?search_query=christmas+cookies+decorating+shorts'),
    1035: ('TikTok · remiks', 'Więcej wersji Santa Mouse', 'https://www.tiktok.com/search?q=santa%20mouse%20remix'),
    967: ('TikTok · skecz', 'Zobacz inne wejścia złoczyńców', 'https://www.tiktok.com/search?q=villain%20trend%20chair'),
    968: ('TikTok · mem', 'Zobacz więcej wersji sicnorp', 'https://www.tiktok.com/search?q=sicnorp'),
    969: ('YouTube Shorts · ranking', 'Więcej filmów z popcornem na komendę', 'https://www.youtube.com/results?search_query=popcorn+machine+say+pop+shorts'),
    803: ('TikTok · mem muzyczny', 'Znajdź inne wersje na TikToku', 'https://www.tiktok.com/search?q=One%20Day%20Little%20Viking'),
    804: ('TikTok · taniec', 'Zobacz zestaw klipów', 'https://viralremix.org/jingle-bell-brazil-dance'),
    805: ('TikTok · dźwięk i gest', 'Zobacz przeróbki i klipy', 'https://viralremix.org/tsundere-hmph'),
    816: ('TikTok · lore streamerów', 'Szukaj wersji na TikToku', 'https://www.tiktok.com/search?q=Jupiter%20Incident%202011'),
    817: ('TikTok i X · GTA VI', 'Szukaj #2apples na TikToku', 'https://www.tiktok.com/tag/2apples'),
    818: ('Obrazek reakcji', 'Szukaj wersji na X', 'https://x.com/search?q=%22paws%20at%20you%22%20hop%20online'),
    819: ('TikTok · challenge', 'Szukaj wersji na TikToku', 'https://www.tiktok.com/search?q=kung%20fu%20fighting%20bottle%20stack'),
    820: ('TikTok · dźwięk', 'Szukaj wersji na TikToku', 'https://www.tiktok.com/search?q=my%20moon%20my%20man%20soft%20launch'),
    821: ('YouTube Shorts · ranking', 'Otwórz najpopularniejszy Short', 'https://www.youtube.com/@OldGuyEnergy/shorts'),
}

# Direct, verified posts people can watch (checked 2026-12-03: page/oEmbed resolves, author + views read from the post).
# (label, url) — label names the creator and platform; views only where read from the post itself.
CLIPS = {
    1036: (('@user8845285868534 · 131 300 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@user8845285868534/video/7721231429513776406'), ('@user8565529852663 · 56 100 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@user8565529852663/video/7720853912827317526')),
    1037: (('@marianamiamorch · 4 000 000 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@marianamiamorch/video/7720326531607760134'), ('@assia_mouna23 · 687 700 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@assia_mouna23/video/7719929321095482632')),
    1038: (('@tarayummy · 1 700 000 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@tarayummy/video/7719758951851642126'), ('@cadyebs · 2 400 000 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@cadyebs/video/7719697805291408653')),
    1033: (('@reqdeca · 5 600 000 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@reqdeca/video/7716660115021106462'), ('@5ivstar2 · 933 800 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@5ivstar2/video/7718196973836242189')),
    1034: (('Mia’s Family · Śnieżny przejazd (YouTube Shorts)', 'https://www.youtube.com/shorts/Y5VD52SokDU'), ('Old Guy Energy · Dekorowanie ciastek (YouTube Shorts)', 'https://www.youtube.com/shorts/PPMUMnA_oiE')),
    1035: (('@ashneufit · 101 600 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@ashneufit/video/7720819043850112287'), ('@joeycandler · 21 600 wyświetleń (TikTok, 22.12.2026)', 'https://www.tiktok.com/@joeycandler/video/7718272501427473678')),
    967: (('@shayzlamma · 4,2 mln wyświetleń (TikTok, 15.12.2026)', 'https://www.tiktok.com/@shayzlamma/video/7712500563203771668'),
          ('@maddiespam_016 · 6,2 mln wyświetleń (TikTok, 15.12.2026)', 'https://www.tiktok.com/@maddiespam_016/video/7712712852640894222')),
    968: (('@saintablanca · 2,4 mln wyświetleń (TikTok, 15.12.2026)', 'https://www.tiktok.com/@saintablanca/video/7715114005555088662'),
          ('@bestiee.k · 2,3 mln wyświetleń (TikTok, 15.12.2026)', 'https://www.tiktok.com/@bestiee.k/video/7716032316056997143')),
    969: (('Prototype Leaked · Popcorn na komendę (YouTube Shorts)', 'https://www.youtube.com/shorts/vdXPKVQHE94'),
          ('Mera Happy · Dziecko i bernardyn (YouTube Shorts)', 'https://www.youtube.com/shorts/-7y3tVmOq3w'),
          ('Kosar Skills · Mini Cristiano czy Ferrari? (YouTube Shorts)', 'https://www.youtube.com/shorts/nZzn6Bnw7_8')),
    803: (('Iron Peak · oficjalny teledysk (YouTube)', 'https://www.youtube.com/watch?v=_nvNfcKicGE'),
          ('@iron.peak · 3,6 mln wyświetleń (TikTok)', 'https://www.tiktok.com/@iron.peak/video/7707285758683516182'),
          ('@sound.crumbs (TikTok)', 'https://www.tiktok.com/@sound.crumbs/video/7713612455234096415')),
    804: (('@_hxldxn · 5,3 mln wyświetleń (TikTok)', 'https://www.tiktok.com/@_hxldxn/video/7707086617445502239'),
          ('@alizechinchilla · 1,6 mln (TikTok)', 'https://www.tiktok.com/@alizechinchilla/video/7707402419784699150')),
    805: (('@assistantvaskaz · 9,6 mln wyświetleń (TikTok)', 'https://www.tiktok.com/@assistantvaskaz/video/7704803394174586113'),
          ('@aliencatfreddie · wersja z kotem (TikTok)', 'https://www.tiktok.com/@aliencatfreddie/video/7706762324996148511')),
    816: (('KreekCraft · „i called the police..” (YouTube Shorts)', 'https://www.youtube.com/shorts/Napk0QsuRdk'),
          ('@doodlegoober_098 · 2,8 mln wyświetleń (TikTok)', 'https://www.tiktok.com/@doodlegoober_098/video/7711023798996307222'),
          ('CaseOh reaguje na mem (X)', 'https://x.com/CaseOhUpdates0/status/2124600036185018442')),
    817: (('@gakidx · 4 mln wyświetleń (TikTok)', 'https://www.tiktok.com/@gakidx/video/7710328684137270560'),
          ('@_SchizoPosting · „2 apples” (X)', 'https://x.com/_SchizoPosting/status/2124601047020626131'),
          ('@nirami1 · przeróbka (TikTok)', 'https://www.tiktok.com/@nirami1/video/7712221479005375783')),
    818: (('Epic Games · „*paws at you* hop online” (X)', 'https://x.com/EpicGames/status/2115580621804425599'),
          ('@pivotuptilt · wersja gamingowa (X)', 'https://x.com/pivotuptilt/status/2115269488014946508')),
    819: (('@meganharkinx · 5,3 mln wyświetleń (TikTok)', 'https://www.tiktok.com/@meganharkinx/video/7710390789053926688'),
          ('@tesslamotor · 3,4 mln (TikTok)', 'https://www.tiktok.com/@tesslamotor/video/7713097950091611423')),
    820: (('FINNEAS · My Moon My Man (YouTube)', 'https://www.youtube.com/watch?v=W-87miXZXPg'),
          ('Wersja live, Canadian Songwriters Hall of Fame (YouTube)', 'https://www.youtube.com/watch?v=BviQXx3Y2V4'),
          ('@kirstennreads · 1,8 mln, o historii piosenki (TikTok)', 'https://www.tiktok.com/@kirstennreads/video/7706607817574124830')),
    821: (('Old Guy Energy · The Smallest Breath Won Again', 'https://www.youtube.com/shorts/HwT0SqSrNsQ'),
          ('Zack D. Films · Trapped In A Car With No Brakes', 'https://www.youtube.com/shorts/a2nLHF3vF0k'),
          ('Sam Family · Dada Hugged Mama First', 'https://www.youtube.com/shorts/yPo2gCvT1Y0'),
          ('He Thought The Stingray Was Flying', 'https://www.youtube.com/shorts/IRPqZLeU-fs'),
          ('Nibbly · królik i kable', 'https://www.youtube.com/shorts/ttyPvJ014P0')),
}

PICKS = (
    ('TikTok · montaż', 'Cztery życzenia dżina', 'Pierwsze ujęcie zapowiada cztery życzenia, a każde następne odsłania kolejne zdjęcie. Puenta działa dzięki zmianom obrazu zsynchronizowanym z dźwiękiem.', 'https://www.tiktok.com/@sub_marine_3/video/7713002550059863326', 'Virlo · przykłady i opis', 'https://virlo.ai/trends/genie-you-have-4-wishes-glow-up'),
    ('TikTok · lip-dub', 'Huss Huss Huss', 'Animacja z Robloxa o mieście, w którym wszyscy tylko imprezują, przerywana okrzykiem „huss”. Twórcy dogrywają do niej usta i przerabiają animację. 4. miejsce w listopadowym głosowaniu Know Your Meme.', '', 'Know Your Meme · Mem Miesiąca', 'https://knowyourmeme.com/editorials/poll/see-the-winner-of-november-2026s-meme-of-the-month'),
    ('TikTok · podsumowanie roku', '„A Random Day In…”', 'Jeden zwykły klip z każdego miesiąca, podpisany „a random day in January”, „February” i dalej. Prosty format na koniec roku, bez scenariusza.', '', 'New Engen · trendy grudnia', 'https://newengen.com/insights/tiktok-trends/'),
    ('TikTok · taniec grupowy', 'Chipmunks Dance', 'Trzy osoby wykonują szybki, celowo głupkowaty układ skoków i obrotów do przyspieszonego „You Spin Me Round”.', '', 'New Engen · trendy grudnia', 'https://newengen.com/insights/tiktok-trends/'),
    ('TikTok · święta', 'Mariah „It\'s Time”', 'Coroczne „It\'s time” Mariah Carey jako podkład do ubierania choinki, pierwszego świątecznego napoju i ogłoszenia startu sezonu.', '', 'New Engen · trendy grudnia', 'https://newengen.com/insights/tiktok-trends/'),
    ('TikTok i Reels · poza', 'Bicep Heart', 'Zgięte ramię i druga dłoń tworzą kontur serca. W wersjach nagrywanych we dwoje druga osoba może pojawić się w środku kadru.', '', 'Know Your Meme · przykłady', 'https://knowyourmeme.com/memes/bicep-heart-trend'),
)

# Charts quoted from third-party trackers, each with its own single metric. Never merge them.
CHARTS = (
    {'id': 'kym', 'title': 'Mem Miesiąca, listopad 2026', 'metric': '% głosów', 'source': 'Know Your Meme, 01.12.2026',
     'url': 'https://knowyourmeme.com/editorials/poll/see-the-winner-of-november-2026s-meme-of-the-month',
     'rows': (('Jupiter Incident 2011!', '21%'), ('Afera Jensena Huanga (memy)', 'ok. 11%'), ('Snow Leopard Paws at You', '8%'),
              ('Huss Huss Huss', 'ok. 7%'), ('Fortnite Pirate Shop Token', '6%'))},
    {'id': 'shorts', 'title': 'YouTube Shorts, tydzień od 30.11.2026', 'metric': 'wyświetlenia / dzień', 'source': 'ScrollSonar (USA, filmy z 7 dni)',
     'url': 'https://scrollsonar.com/trends/youtube-shorts',
     'rows': (('The Smallest Breath Won Again · @OldGuyEnergy', '17,6 mln'), ('Trapped In A Car With No Brakes · @zackdfilms', '8,2 mln'),
              ('Bunny Chewing Cables? · @nibbly_YT', '6,5 mln'), ('Dada Hugged Mama First… · @SamFamily-68', '5,7 mln'),
              ('He Thought The Stingray Was Flying… · @FilePikiranWanita', '5 mln'))},
)
