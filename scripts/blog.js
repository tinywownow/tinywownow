/* Blog posts. Add a new object to this array, run `node scripts/build.js`, commit and push.
   body is trusted HTML written by us. faq and sources are plain text (escaped by the build).
   tools = tool ids shown as "Try it" cards under the post. Section headings need an id (used for the contents list). */
'use strict';
module.exports = [
  {
    slug: 'make-scanned-pdf-searchable',
    title: 'How to Make a Scanned PDF Searchable',
    seoTitle: 'How to Make a Scanned PDF Searchable, Free',
    h1: 'How to Make a Scanned PDF Searchable (Without Uploading It)',
    meta: 'Make a scanned PDF searchable free in your browser, with no upload. See our OCR test on clean, tilted, low resolution, faint and grainy pages.',
    og: '/blog-img/make-scanned-pdf-searchable-og.png',
    ogAlt: 'Make a scanned PDF searchable, free and in your browser. Tool from TinyWow Now.',
    related: ['merge-pdf-without-uploading'],
    guide: { tool: 'ocr-pdf', text: 'Read our tested guide: How to Make a Scanned PDF Searchable' },
    author: { name: 'Ahmad Ashraf', bio: 'writes the guides on TinyWow Now and tests each tool in the browser before publishing a guide about it.' },
    published: '2026-12-29',
    updated: '2026-12-29',
    readMin: 5,
    answer: 'To make a scanned PDF searchable, open our free OCR PDF tool, add the file, choose the language and click Make PDF searchable. The tool adds hidden text under your page images. Your PDF stays on your computer. In our test, a clean one page scan gave 226 of 226 words correct.',
    body:
      '<h2 id="check">Is your PDF a scan?</h2>' +
      '<p>A scanned PDF holds a picture of each page. It looks like text, but your computer sees only an image.</p>' +
      '<p>Open the file and press Ctrl+F (Command+F on a Mac), then search for a word you can see. If the search finds nothing, and you cannot select a single word with the mouse, the page is a scan.</p>' +
      '<p>OCR means optical character recognition. It reads the picture and works out the letters.</p>' +
      '<h2 id="steps">How to make the PDF searchable</h2>' +
      '<ol>' +
      '<li>Open <a href="/ocr-pdf">OCR PDF</a>.</li>' +
      '<li>Add your scanned PDF.</li>' +
      '<li>Choose the <em>Language of the text</em>. For a long file, you can also type page numbers, such as 1-3, under <em>Pages</em>.</li>' +
      '<li>Click <em>Make PDF searchable</em> and wait while the tool reads each page.</li>' +
      '<li>Download the new PDF. You also get a .txt file with the same words.</li>' +
      '</ol>' +
      '<figure><img src="/blog-img/ocr-pdf-result.webp" width="913" height="836" loading="lazy" alt="A 254 KB scanned PDF in the OCR PDF tool, English chosen as the language, and a finished searchable PDF of 266 KB with 226 words recognised"><figcaption>Our real test run: a 254 KB scan in, a 266 KB searchable PDF out.</figcaption></figure>' +
      '<p>Your pages look the same as before. The tool places the words it read under the picture, where you cannot see them. A page that already has selectable text stays as it is.</p>' +
      '<p>The first run downloads the language data, so it needs an internet connection.</p>' +
      '<h2 id="test">How accurate is it? Our test</h2>' +
      '<p>We wrote a one page room hire agreement with 226 words, including dates, times, prices and a reference number. We then turned it into five imitation scans. We made these pages on a computer, not with a real scanner, so treat the figures as a guide.</p>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Test page</th><th>Words correct</th><th>What went wrong</th><th>Time</th></tr></thead><tbody>' +
      '<tr><td>Clean, 200 dpi</td><td>226 of 226 (100%)</td><td>Nothing</td><td>11 s first run, 8 s later</td></tr>' +
      '<tr><td>Faint grey print, slight blur</td><td>226 of 226 (100%)</td><td>Nothing</td><td>8 s</td></tr>' +
      '<tr><td>Tilted by 5 degrees</td><td>221 of 226 (98%)</td><td>Small slips, such as &quot;Mis.&quot; for &quot;Mrs.&quot;</td><td>7 s</td></tr>' +
      '<tr><td>Low resolution, 100 dpi</td><td>212 of 226 (94%)</td><td>Slips such as &quot;$:45&quot; for &quot;8:45&quot;</td><td>8 s</td></tr>' +
      '<tr><td>Faint and grainy</td><td>57 of 226 (25%)</td><td>Mostly nonsense, with prices and dates lost</td><td>102 s</td></tr>' +
      '</tbody></table></div>' +
      '<p>We ran the test on 29 December 2026 in Chrome on a Windows 10 PC. We counted a word as correct only when its letters, numbers and punctuation all matched. Your times will depend on your computer.</p>' +
      '<p>A five page copy of the clean scan took about 35 seconds and gave 1,130 words. The file grew from 1.24 MB to 1.29 MB.</p>' +
      '<h2 id="quality">What spoils the result most</h2>' +
      '<p>Grain was the problem in our test, not faint print. The faint page read perfectly. When we added speckled noise to a similar page, the score fell to 25% and the run took far longer.</p>' +
      '<figure><img src="/blog-img/ocr-pdf-scan-quality.webp" width="1530" height="560" loading="lazy" alt="Two crops of the same faint page. The smooth one scored 226 of 226 words and the grainy one scored 57 of 226"><figcaption>You can still read both pages. The tool could read only the first one well.</figcaption></figure>' +
      '<p>Before you run the tool, give it the best scan you can:</p>' +
      '<ul>' +
      '<li>Zoom in on the page. If you see speckles around the letters, scan it again.</li>' +
      '<li>Scan at 200 dpi or higher. Our 100 dpi page lost 14 words. Our tool uses the Tesseract engine, and its makers suggest at least 300 dpi.</li>' +
      '<li>Lay the paper straight. A 5 degree tilt cost us 5 words.</li>' +
      '</ul>' +
      '<p>Always check names, dates and amounts against the page before you rely on them. A search for a misread word will find nothing.</p>' +
      '<h2 id="languages">Which languages work?</h2>' +
      '<p>English, Spanish, French and German give you a searchable PDF and a text file. Urdu, Hindi and Arabic give you a text file only. We tested English alone, so we cannot say how accurate the other languages are.</p>' +
      '<p>The tool reads up to 100 pages at a time. Handwriting and tilted phone photos may read poorly.</p>' +
      '<h2 id="offline">A command line option</h2>' +
      '<p>OCRmyPDF is a free, open source program that adds a text layer to scanned PDFs on your own computer. On Windows you install Tesseract and other parts first, so it suits people who are happy with a terminal. The basic command is:</p>' +
      '<pre><code>ocrmypdf input.pdf output.pdf</code></pre>' +
      '<p>Its <code>--deskew</code> option straightens crooked pages before it reads them. We did not test OCRmyPDF ourselves.</p>' +
      '<h2 id="privacy">Is your PDF uploaded?</h2>' +
      '<p>No. During our test the page only downloaded files and sent no upload request. The reading happens inside your browser, which matters for contracts, invoices and ID papers.</p>' +
      '<p>Next, copy the words out with <a href="/pdf-to-text">PDF to Text</a> or make a document with <a href="/pdf-to-word">PDF to Word</a>. To shrink the file, use <a href="/compress-pdf">Compress PDF</a>.</p>',
    faq: [
      ['Can I make a scanned PDF searchable for free?', 'Yes. Our OCR PDF tool is free, with no sign-up and no watermark. OCRmyPDF is a free program for your own computer.'],
      ['Do I need Adobe Acrobat?', 'No. A browser tool or a free program such as OCRmyPDF can add the text layer.'],
      ['Will OCR change how my PDF looks?', 'No. Our tool keeps your page images and adds hidden text under them.'],
      ['Why can I still not find a word after OCR?', 'The tool may have misread it. Open the .txt file to see what it read, and scan the page again if it is grainy.'],
      ['Does it work with Urdu?', 'The tool reads Urdu and gives you a text file. It cannot place Urdu text inside the PDF.'],
      ['Can I turn the scan into a Word file?', 'Yes. Make the PDF searchable first, then use PDF to Word. Check the result by eye.']
    ],
    sources: [
      { n: 'OCRmyPDF documentation: Installing OCRmyPDF', u: 'https://ocrmypdf.readthedocs.io/en/latest/installation.html' },
      { n: 'OCRmyPDF documentation: Advanced features', u: 'https://ocrmypdf.readthedocs.io/en/latest/advanced.html' },
      { n: 'Tesseract OCR: Improving the quality of the output', u: 'https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html' }
    ],
    tools: ['ocr-pdf', 'pdf-to-text', 'pdf-to-word', 'compress-pdf']
  },
  {
    slug: 'extract-audio-from-video',
    title: 'How to Extract Audio from Video on Windows',
    seoTitle: 'How to Extract Audio from Video on Windows, Free',
    h1: 'How to Extract Audio from Video on Windows',
    meta: 'Extract audio from video free on Windows, no upload. Save MP3, M4A or WAV, see file sizes, a lossless option, and VLC, Clipchamp, Mac and iPhone steps.',
    og: '/blog-img/extract-audio-from-video-og.png',
    ogAlt: 'Get the sound out of a video on Windows as MP3, M4A or WAV. Free tool from TinyWow Now.',
    related: ['compress-video-for-email'],
    relatedOnly: true,
    guide: { tool: 'extract-audio', text: 'Read our tested guide: How to Extract Audio from Video on Windows' },
    author: { name: 'Ahmad Ashraf', bio: 'writes the guides on TinyWow Now and tests each tool in the browser before publishing a guide about it.' },
    published: '2026-12-13',
    updated: '2026-12-18',
    readMin: 6,
    answer: 'To extract audio from a video on Windows, open our free Extract Audio from Video tool and add the file. Pick MP3, M4A, WAV or Original sound. Then click Extract audio. The video stays on your computer. In our test, a 3 minute video of 45 MB gave a 2.2 MB MP3.',
    body:
      '<h2 id="glance">Which format should you pick?</h2>' +
      '<p>We took one 3 minute test video (720p, 45.31 MB, spoken audio) and saved its sound four ways. The last row copies the track without re-encoding.</p>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Output</th><th>Size in our test</th><th>Sound re-encoded?</th><th>Pick it for</th></tr></thead><tbody>' +
      '<tr><td>MP3</td><td>2.21 MB</td><td>Yes</td><td>Sharing, car stereos and old players</td></tr>' +
      '<tr><td>M4A (AAC)</td><td>3.20 MB</td><td>Yes</td><td>Phones and Apple apps</td></tr>' +
      '<tr><td>WAV</td><td>30.28 MB</td><td>Converted to uncompressed sound</td><td>Editing software and transcription apps that ask for WAV</td></tr>' +
      '<tr><td>Original sound (copy)</td><td>2.24 MB</td><td>No</td><td>Keeping the original sound exactly</td></tr>' +
      '</tbody></table></div>' +
      '<p>If you are not sure, choose MP3. Music can give larger files than speech, as our second test below shows.</p>' +
      '<p>Starting from one format? We also tested <a href="/mp4-to-mp3">MP4 to MP3</a>, <a href="/mov-to-mp3">MOV to MP3</a> (with an HEVC file) and <a href="/mkv-to-mp3">MKV to MP3</a> (with Opus and two audio tracks).</p>' +
      '<h2 id="browser">How to extract audio in your browser</h2>' +
      '<p>People also call this converting video to MP3, or MP4 to MP3 when the video is an MP4 file. By default the tool saves MP3 at high-quality variable bitrate (VBR level 2) and M4A at a 192 kbps setting.</p>' +
      '<ol>' +
      '<li>Open <a href="/extract-audio-from-video">Extract Audio from Video</a>.</li>' +
      '<li>Add your video. MP4, MOV, MKV, WebM and AVI files all work.</li>' +
      '<li>Choose <em>MP3</em>, <em>M4A (AAC)</em>, <em>WAV</em> or <em>Original sound</em> under Format.</li>' +
      '<li>For MP3 or M4A you can also pick a bitrate from 96 to 320 kbps. <em>Standard</em> suits most people.</li>' +
      '<li>To keep only one part, type a <em>Start</em> and <em>End</em> time, such as 1:00 and 1:30. Leave both blank for the whole track.</li>' +
      '<li>Click <em>Extract audio</em>.</li>' +
      '<li>Click <em>Download</em>. The audio file keeps the name of your video.</li>' +
      '</ol>' +
      '<figure><img src="/blog-img/extract-audio-mp3-result.webp" width="881" height="626" loading="lazy" alt="A 45.31 MB video added to the tool, MP3 chosen as the format, and a finished 2.21 MB MP3 file with a Download button"><figcaption>Our real test run: a 45.31 MB video in, a 2.21 MB MP3 out.</figcaption></figure>' +
      '<p>The first run downloads a video engine of about 30 MB, so it needs an internet connection and a little patience. The tool accepts files up to about 2 GB. We tried a 1.78 GB, 6 minute video on our PC, and it worked. A phone or an older computer may struggle with a file that size.</p>' +
      '<h2 id="test">What we measured</h2>' +
      '<p>We ran the test on 13 December 2026 in Chrome on a Windows 10 PC. The MP3 took about 16 seconds with the engine download, the M4A about 18 and the WAV about 1. Your times will depend on your computer and the length of the video.</p>' +
      '<p>One result surprised us. The sound inside our video was 2.24 MB, but the M4A from the tool was 3.20 MB. The standard setting re-encodes at a higher bitrate, which makes the file bigger without making it sound better. To avoid that, choose <em>Original sound</em>: it gave us a 2.24 MB M4A with exactly the same audio.</p>' +
      '<h3>A stereo music test and an MKV test</h3>' +
      '<p>We then made two more 3 minute test videos. One carries stereo music, looped from the ringtones that come with Windows. The other is an MKV file with spoken Opus audio.</p>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Test video</th><th>Video size</th><th>Saved as</th><th>Audio size</th></tr></thead><tbody>' +
      '<tr><td>MP4 with stereo music</td><td>47.08 MB</td><td>MP3</td><td>2.69 MB</td></tr>' +
      '<tr><td>MP4 with stereo music</td><td>47.08 MB</td><td>M4A</td><td>4.02 MB</td></tr>' +
      '<tr><td>MKV with spoken audio</td><td>45.05 MB</td><td>MP3</td><td>2.27 MB</td></tr>' +
      '</tbody></table></div>' +
      '<p>With the video engine already downloaded, each run took about 5 to 9 seconds. The music video held 4.01 MB of sound, so its M4A barely grew.</p>' +
      '<p>We also tried the bitrate choice on the music video. MP3 came to 2.06 MB at 96 kbps and 6.87 MB at 320 kbps. M4A came to 2.05 MB at 96 kbps, but only 4.91 MB at 320, because the AAC encoder stayed well under that target.</p>' +
      '<figure><img src="/blog-img/extract-audio-mkv-result.webp" width="881" height="626" loading="lazy" alt="A 45.05 MB MKV video added to the tool and a finished 2.27 MB MP3 file with a Download button"><figcaption>The MKV test: a 45.05 MB file in, a 2.27 MB MP3 out.</figcaption></figure>' +
      '<h2 id="lossless">How to keep the original sound without re-encoding</h2>' +
      '<p>In our tool, choose <em>Original sound</em> under Format. It copies the track and picks the file type to match: .m4a for AAC, .opus for Opus and .mp3 for MP3.</p>' +
      '<p>FFmpeg is a free command line program that can copy the sound out of a video untouched. Install it, open a terminal in the folder with your video and run this line:</p>' +
      '<pre><code>ffmpeg -i video.mp4 -vn -c:a copy audio.m4a</code></pre>' +
      '<p>The <code>-vn</code> part drops the picture, and <code>-c:a copy</code> copies the sound as it is. We compared checksums of the audio before and after on our test file, and they matched exactly.</p>' +
      '<p>The <code>.m4a</code> ending suits AAC sound, which most MP4 videos use. An MKV or WebM file may hold another kind of sound. On our MKV with Opus audio, FFmpeg refused the .m4a ending, and the same command worked with .opus.</p>' +
      '<h2 id="vlc">How to convert video to MP3 with VLC</h2>' +
      '<p>VLC is a free media player that can also save the sound of a video. We tested these steps with VLC 3.0.24 on a Windows 10 PC on 13 December 2026.</p>' +
      '<ol>' +
      '<li>Open VLC and choose <em>Media</em>, then <em>Convert / Save</em>.</li>' +
      '<li>Click <em>Add</em>, pick your video and click <em>Convert / Save</em>.</li>' +
      '<li>Open the <em>Profile</em> list, scroll down and choose <em>Audio - MP3</em>.</li>' +
      '<li>Click <em>Browse</em>, type a file name that ends in .mp3 and click <em>Start</em>.</li>' +
      '</ol>' +
      '<figure><img src="/blog-img/extract-audio-vlc-convert.webp" width="502" height="413" loading="lazy" alt="The VLC Convert window with a test MP4 as the source, the Audio - MP3 profile chosen, a destination file ending in .mp3 and a Start button"><figcaption>VLC just before we clicked Start.</figcaption></figure>' +
      '<p>Our 45.31 MB test video gave a 2.75 MB stereo MP3 at 128 kbps. That is a little larger than the 2.21 MB file from our tool, which used a variable bitrate. VLC is a desktop program, so the 2 GB limit of our tool does not apply to it.</p>' +
      '<h2 id="clipchamp">What about Clipchamp?</h2>' +
      '<p>Clipchamp is the video editor from Microsoft. According to Microsoft, its audio-only export is for projects that contain only audio, and it saves an M4A file. So you would detach the audio, delete the video clip and then export. It suits you if you also want to trim or edit the sound. We did not test this route.</p>' +
      '<h2 id="mac">How to do it on a Mac or an iPhone</h2>' +
      '<p>On a Mac, open the video in QuickTime Player, choose <em>File</em>, then <em>Export As</em>, then <em>Audio Only</em>. Apple says this saves an MPEG-4 audio file.</p>' +
      '<p>On an iPhone, create a shortcut in the Shortcuts app with the <em>Encode Media</em> action set to <em>Audio Only</em>, followed by <em>Save File</em>. We have not tested the Mac or iPhone steps ourselves.</p>' +
      '<h2 id="size">How big will the audio file be?</h2>' +
      '<p>WAV size is easy to work out, because WAV does not shrink the sound. CD quality stereo uses 44,100 samples a second, 2 channels and 2 bytes per sample. That is 176,400 bytes a second, or about 10 MB a minute. An hour of WAV is therefore about 600 MB.</p>' +
      '<p>MP3 and M4A are far smaller. Our spoken test came to less than 1.1 MB a minute in both. To email a recording, avoid WAV: our 30 MB WAV is over the 25 MB attachment limit in Gmail. Our guide on <a href="/blog/compress-video-for-email">sending a video by email</a> covers the case where you need the picture too.</p>' +
      '<h2 id="problems">If something goes wrong</h2>' +
      '<p>A message that the video has no audio track means the file is silent, which is common with screen recordings made without a microphone.</p><p>A file over 2 GB is too large for the tool. Cut it on your computer first, or use FFmpeg. To do the opposite job and keep a silent picture, use <a href="/remove-audio-from-video">Remove Audio from Video</a>.</p>' +
      '<h2 id="privacy">Is your video uploaded?</h2>' +
      '<p>No. During our test the page only downloaded files, such as the video engine, and sent no upload request. The work happens inside your browser. Only extract sound from videos that you have the right to use.</p>',
    faq: [
      ['How do I extract audio from a video for free?', 'Use a browser tool such as Extract Audio from Video, or a free program such as VLC or FFmpeg. None of them asks for payment.'],
      ['Can I extract audio from video without losing quality?', 'Yes. Choose Original sound in our tool, or use FFmpeg with the -c:a copy option. Saving as MP3 or M4A re-encodes it.'],
      ['Which is better, MP3 or M4A?', 'MP3 plays on the widest range of devices. M4A suits phones and Apple apps. For speech, you are unlikely to notice a difference.'],
      ['Why is my WAV file so large?', 'WAV stores sound without compression, so CD quality stereo takes about 10 MB a minute.'],
      ['Can I extract audio from an MKV or MOV file?', 'Yes. The tool accepts MKV and MOV files as well as MP4, WebM and AVI.'],
      ['Can I paste a YouTube link?', 'No. The tool works with video files saved on your device, not with links.'],
      ['What is the largest video I can use?', 'The tool accepts files up to about 2 GB. A phone may struggle with large files.'],
      ['How long does it take?', 'In our test, a 3 minute, 45 MB video took about 16 seconds for MP3, including the first engine download.'],
      ['Can I extract only part of the audio?', 'Yes. Type a start and end time in the tool before you click Extract audio.']
    ],
    sources: [
      { n: 'FFmpeg documentation', u: 'https://ffmpeg.org/ffmpeg.html' },
      { n: 'University of Michigan: Convert video to audio using VLC', u: 'https://teamdynamix.umich.edu/TDClient/30/Portal/KB/Article/11526/Convert-Video-to-Audio-Using-VLC' },
      { n: 'Microsoft Support: Exporting and saving a video in Clipchamp', u: 'https://support.microsoft.com/en-us/clipchamp/exporting-and-saving-a-video-in-clipchamp' },
      { n: 'Apple Support: Export movies with QuickTime Player on Mac', u: 'https://support.apple.com/guide/quicktime-player/export-movies-qtp20e395859/mac' },
      { n: 'Apple Support: Encode Media action in Shortcuts', u: 'https://support.apple.com/guide/shortcuts/encode-media-apd0ae97a171/ios' },
      { n: 'Google: Send attachments with your Gmail message', u: 'https://support.google.com/mail/answer/6584' }
    ],
    tools: ['extract-audio', 'mute-video', 'compress-video', 'trim-video']
  },
  {
    slug: 'convert-heic-to-pdf',
    title: 'How to Convert HEIC to PDF on Windows',
    seoTitle: 'Convert HEIC to PDF on Windows, Free',
    h1: 'How to Convert HEIC to PDF on Windows',
    meta: 'Turn iPhone HEIC photos into one PDF on Windows. Set the page order and size, with no upload, plus the built-in Print to PDF and iPhone methods.',
    og: '/blog-img/convert-heic-to-pdf-og.png',
    ogAlt: 'HEIC photos to one PDF file on Windows. Free converter from TinyWow Now.',
    related: ['open-heic-files-on-windows'],
    author: { name: 'Ahmad Ashraf', bio: 'writes the guides on TinyWow Now and tests each tool in the browser before publishing a guide about it.' },
    published: '2026-12-07',
    updated: '2026-12-07',
    readMin: 5,
    answer: 'To convert HEIC to PDF on Windows, open our free HEIC to PDF tool, and add your photos. Set the order with the arrows, then click Create PDF. You get one PDF with one photo on each page. The tool works in your browser, so the photos do not upload.',
    body:
      '<h2 id="why">When a PDF beats separate photos</h2>' +
      '<p>Many forms ask for one document: expense claims, rental applications, homework and insurance reports. Loose HEIC files often fail there, because the site cannot read the format. One PDF opens on almost any computer and keeps your pages in order. If you only want to view the photos, read <a href="/blog/open-heic-files-on-windows">how to open HEIC files on Windows</a> instead.</p>' +
      '<h2 id="ways">Three ways to make the PDF</h2>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Method</th><th>You need</th><th>Best for</th></tr></thead><tbody>' +
      '<tr><td>HEIC to PDF in your browser</td><td>Any modern browser</td><td>Several HEIC photos in a chosen order, with nothing to install</td></tr>' +
      '<tr><td>Microsoft Print to PDF</td><td>Windows, plus the HEIF and HEVC extensions</td><td>People who already open HEIC photos on their PC</td></tr>' +
      '<tr><td>Files app on the iPhone</td><td>The photos on your phone</td><td>Making the PDF before the photos reach a computer</td></tr>' +
      '</tbody></table></div>' +
      '<h2 id="steps">How to convert HEIC to PDF in your browser</h2>' +
      '<ol>' +
      '<li>Open <a href="/heic-to-pdf">HEIC to PDF</a>. It reads HEIC, HEIF and HIF files.</li>' +
      '<li>Add all your photos at once.</li>' +
      '<li>Use the up and down arrows beside each file to set the page order.</li>' +
      '<li>Choose a Page size: <em>A4</em>, <em>US Letter</em> or <em>Same size as each image</em>.</li>' +
      '<li>Click <em>Create PDF</em> and download images.pdf.</li>' +
      '</ol>' +
      '<figure><img src="/blog-img/heic-to-pdf-order.webp" width="1068" height="415" loading="lazy" alt="HEIC to PDF conversion with three HEIC files listed, up and down arrows beside each, a Page size option set to A4 and a Create PDF button"><figcaption>Three HEIC test files, ready to convert. The arrows set which photo becomes page one.</figcaption></figure>' +
      '<h2 id="test">What we got in our test</h2>' +
      '<p>On 7 December 2026 we added three HEIC test pictures: two wide and one tall. We added them in the wrong order and fixed it with one click on an arrow. The A4 setting gave three pages, and each page turned to match its picture.</p>' +
      '<figure><img src="/blog-img/heic-to-pdf-result-pages.webp" width="1260" height="481" loading="lazy" alt="The three pages of the finished PDF: a landscape page numbered 1, a portrait page numbered 2 and a landscape page numbered 3, each with a white margin"><figcaption>The real pages from our test PDF. Pages 1 and 3 are landscape, and page 2 is portrait.</figcaption></figure>' +
      '<p>The three HEIC files added up to 29 KB, and the PDF came to 168 KB. Your photos hold far more detail than our drawings, so your numbers will differ. Still, expect the PDF to be larger than the HEIC files.</p>' +
      '<h2 id="size">A4, US Letter or same size as each image?</h2>' +
      '<p>Choose A4 or US Letter if anyone will print the file or if a form expects a normal document. US Letter is the usual paper in the United States and Canada. The tool fits each photo inside the page with a small margin.</p>' +
      '<p>Same size as each image removes the margin, but the pages can become huge. It counts one pixel as one PDF point, so our 1600 by 1200 picture became a page about 22 by 17 inches. That looks fine on a screen and awkward on paper.</p>' +
      '<h2 id="windows">The built-in Windows method</h2>' +
      '<p>Windows can print photos into a PDF without any website. It needs to open HEIC first, which means the <a href="/blog/open-heic-files-on-windows">HEIF and HEVC extensions</a>.</p>' +
      '<ol>' +
      '<li>Select the photos in File Explorer.</li>' +
      '<li>Right-click them and choose <em>Print</em>.</li>' +
      '<li>Set the printer to <em>Microsoft Print to PDF</em>.</li>' +
      '<li>Pick <em>Full page photo</em>, click <em>Print</em> and name the file.</li>' +
      '</ol>' +
      '<p>Check the preview before you save, because the print window decides the order and may crop a photo to fit.</p>' +
      '<h2 id="iphone">Making the PDF on the iPhone</h2>' +
      '<p>Save the photos to the Files app first. In Files, select the photos, open the More menu and choose <em>Create PDF</em>. Menu names can differ between iOS versions.</p>' +
      '<h2 id="mac">On a Mac or an Android phone</h2>' +
      '<p>On a Mac, select the photos in Finder, Control-click them and choose <em>Quick Actions</em>, then <em>Create PDF</em>. The pages follow the order in which you selected the files.</p>' +
      '<p>On Android, you can open the browser tool above. We have not tested it on an Android phone yet.</p>' +
      '<h2 id="smaller">If the PDF is too large to send</h2>' +
      '<p>Shrink the photos before you build the PDF. Run them through <a href="/compress-image">Compress Image</a>, which accepts HEIC and gives you JPG files. Then add those JPG files to <a href="/jpg-to-pdf">JPG to PDF</a>.</p><p>For a PDF you already made, try <a href="/compress-pdf">Compress PDF</a>. If you only need pictures and no document, use <a href="/heic-to-jpg">HEIC to JPG</a> or <a href="/heic-to-png">HEIC to PNG</a>.</p>' +
      '<h2 id="privacy">Do the photos leave your computer?</h2>' +
      '<p>No. In our test, the page downloaded its code and fonts, and sent no upload request with the photos. The browser reads each HEIC file, turns it into a JPG in memory and writes the PDF on your device.</p>',
    faq: [
      ['Can I convert several HEIC to PDF in one file?', 'Yes. Add all the photos to HEIC to PDF at once. Each photo gets its own page, in the order of the list.'],
      ['Do I need to convert HEIC to JPG first?', 'No. HEIC to PDF reads the files and converts them for you while it builds the PDF.'],
      ['Can I change the page order?', 'Yes. Use the up and down arrows beside each file before you click Create PDF.'],
      ['Why is my PDF larger than the HEIC photos?', 'HEIC compresses photos better than JPG, and the PDF stores them as JPG. Compress the photos first if you need a smaller file.'],
      ['Can I put two photos on one page?', 'Not with this tool, which places one photo on each page. The Windows print window offers layouts with several photos per sheet.'],
      ['Is it free to convert HEIC to PDF?', 'Yes. Our HEIC to PDF tool is free, needs no account and adds no watermark.'],
      ['Can I convert HEIC to PDF on a Mac?', 'Yes. Select the photos in Finder, Control-click them and choose Quick Actions, then Create PDF.']
    ],
    sources: [
      { n: 'Apple Support: Using HEIF or HEVC media on Apple devices', u: 'https://support.apple.com/116944' },
      { n: 'Microsoft Store: HEIF Image Extensions', u: 'https://apps.microsoft.com/detail/9PMMSR1CGPWG' },
      { n: 'Apple Support: Perform quick actions in the Finder on Mac', u: 'https://support.apple.com/guide/mac-help/mchl97ff9142/' },
      { n: 'Laptop Mag: Combine multiple images into one PDF on Windows 11', u: 'https://laptopmag.com/how-to/combine-multiple-images-into-one-pdf-on-windows-11-a-step-by-step-guide' }
    ],
    tools: ['heic-to-pdf', 'heic-to-jpg', 'compress-pdf', 'compress-image']
  },
  {
    slug: 'open-heic-files-on-windows',
    title: 'How to Open HEIC Files on Windows, and Convert Them to JPG',
    seoTitle: 'Open HEIC on Windows and Convert Them to JPG',
    h1: 'How to Open HEIC Files on Windows, and Convert Them to JPG',
    meta: 'Open an iPhone HEIC photo on Windows: change the iPhone setting, install the extensions, use Photos or Paint, or convert HEIC to JPG in your browser.',
    og: '/blog-img/open-heic-files-on-windows-og.png',
    ogAlt: 'Open HEIC files on Windows, or convert to JPG. Free HEIC to JPG converter from TinyWow Now.',
    related: ['compress-image-to-100kb'],
    author: { name: 'Ahmad Ashraf', bio: 'writes the guides on TinyWow Now and tests each tool in the browser before publishing a guide about it.' },
    published: '2026-12-03',
    updated: '2026-12-07',
    readMin: 6,
    answer: 'To open an iPhone HEIC photo on Windows, convert it to JPG. Open HEIC to JPG, add your photos, click Convert to JPG and download the files. The conversion runs in your browser, so the photos are not uploaded. To stop the problem at its source, set the iPhone camera to Most Compatible.',
    body:
      '<h2 id="what">What a HEIC file is</h2>' +
      '<p>HEIC is the photo format that iPhones and iPads use by default. It stores a photo in the HEIF container and compresses it with HEVC. Apple says the High Efficiency setting saves storage while keeping the same visual quality, which is why your iPhone uses it.</p>' +
      '<p>The trouble starts when you leave the Apple world. Many Windows apps, websites and upload forms do not accept HEIC. A photo that looks fine on your phone then fails to open or upload on a PC.</p>' +
      '<h2 id="ways">Six ways to open HEIC photos</h2>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Method</th><th>Cost</th><th>Best for</th></tr></thead><tbody>' +
      '<tr><td>Set the iPhone camera to Most Compatible</td><td>Free</td><td>Future photos only. The phone saves JPG from now on.</td></tr>' +
      '<tr><td>Set Transfer to Mac or PC to Automatic</td><td>Free</td><td>Copying photos by cable. The phone converts them to JPG as they transfer.</td></tr>' +
      '<tr><td>Install the HEIF and HEVC extensions</td><td>HEIF is free. HEVC costs $0.99 in the US Microsoft Store.</td><td>Viewing HEIC in Windows apps. The file stays HEIC, so many sites still reject it.</td></tr>' +
      '<tr><td>Save as JPEG from Photos or Paint</td><td>Free, after you install the extensions</td><td>A few photos. You convert one file at a time.</td></tr>' +
      '<tr><td>Download from iCloud.com as Most Compatible</td><td>Free, with iCloud Photos</td><td>Photos that already sit in your iCloud library.</td></tr>' +
      '<tr><td>Convert HEIC to JPG in your browser</td><td>Free</td><td>Photos you already have, in bulk. Nothing to install, and the photos stay on your device.</td></tr>' +
      '</tbody></table></div>' +
      '<h2 id="convert">How to convert HEIC to JPG in your browser</h2>' +
      '<ol>' +
      '<li>Open <a href="/heic-to-jpg">HEIC to JPG</a>.</li>' +
      '<li>Add your photos. You can add many at once, and the tool also reads .heif and .hif files.</li>' +
      '<li>Choose a Quality: High, Balanced or Smaller file.</li>' +
      '<li>Click <em>Convert to JPG</em>.</li>' +
      '<li>Download each JPG, or download all of them as one ZIP.</li>' +
      '</ol>' +
      '<figure><img src="/blog-img/heic-to-jpg-result.webp" width="1068" height="805" loading="lazy" alt="HEIC to JPG result screen with two converted photos, a Download all ZIP button, Save as PNG and Save as WebP options, and next step links"><figcaption>The result screen after converting two test photos. Each file has its own Download button, and Download all gives one ZIP.</figcaption></figure>' +
      '<p>Under the result, <em>More options</em> lets you save the same photos as PNG or WebP without adding them again. If you need a lossless copy for editing, use <a href="/heic-to-png">HEIC to PNG</a>. If the JPG is too large to send, run it through <a href="/compress-image">Compress Image</a>, or read our guide to <a href="/blog/compress-image-to-100kb">compressing an image to 100 KB</a>. If a form wants one document, see <a href="/blog/convert-heic-to-pdf">how to convert HEIC photos to PDF</a>.</p>' +
      '<h2 id="iphone">Stop getting HEIC from your iPhone</h2>' +
      '<p>You have two settings, and they do different jobs.</p>' +
      '<ul>' +
      '<li><b>Camera format.</b> Go to Settings, then Camera, then Formats, and choose <em>Most Compatible</em>. The camera then saves JPG. Photos you took earlier stay HEIC.</li>' +
      '<li><b>Transfer setting.</b> Go to Settings, then Photos, and under <em>Transfer to Mac or PC</em> choose <em>Automatic</em>. The phone keeps shooting HEIC but converts the photos when you copy them to a computer.</li>' +
      '</ul>' +
      '<figure><img src="/blog-img/iphone-camera-formats-path.webp" width="1000" height="400" loading="lazy" alt="Four steps on an iPhone: Settings, Camera, Formats, then choose Most Compatible"><figcaption>The menu path for the camera setting. This is our own illustration, not a screenshot of iOS.</figcaption></figure>' +
      '<p>Most Compatible makes files larger, so your storage fills faster. The Automatic transfer setting keeps the small files on the phone and gives your PC a JPG.</p>' +
      '<h2 id="extensions">Opening HEIC with Windows extensions</h2>' +
      '<p>Windows reads HEIC through two Microsoft Store add-ons: <a href="https://apps.microsoft.com/detail/9PMMSR1CGPWG" rel="noopener" target="_blank">HEIF Image Extensions</a> and <a href="https://apps.microsoft.com/detail/9nmzlz57r3t7" rel="noopener" target="_blank">HEVC Video Extensions</a>. HEIC photos use HEVC compression, so you need both. HEIF Image Extensions is free. HEVC Video Extensions costs $0.99 in the US Microsoft Store, and the price can differ in other countries.</p>' +
      '<figure><img src="/blog-img/microsoft-store-heif.webp" width="660" height="380" loading="lazy" alt="Microsoft Store page for HEIF Image Extension with an Install button and no price"><figcaption>HEIF Image Extension in the Microsoft Store shows an Install button and no price.</figcaption></figure>' +
      '<figure><img src="/blog-img/microsoft-store-hevc.webp" width="660" height="380" loading="lazy" alt="Microsoft Store page for HEVC Video Extensions with a 0.99 dollar price button"><figcaption>HEVC Video Extensions in the US Microsoft Store, checked on 3 December 2026. The price can differ in other countries.</figcaption></figure>' +
      '<p>Some device makers include a free version, listed as HEVC Video Extensions from Device Manufacturer. This route only helps you view the photo. The file stays HEIC, so a website or app that rejects HEIC still rejects it. Converting to JPG fixes that for every app.</p>' +
      '<h2 id="other">Other ways to convert a HEIC photo</h2>' +
      '<ul>' +
      '<li><b>Photos app.</b> After you install the extensions, open the photo in Photos, select the three-dot menu, choose <em>Save as</em> and pick JPEG. Menu names can differ between versions of the app.</li>' +
      '<li><b>Paint.</b> Right-click the photo, choose <em>Open with</em>, then <em>Paint</em>. Select <em>File</em>, then <em>Save as</em>, then <em>JPEG picture</em>.</li>' +
      '<li><b>Apple iCloud.</b> In iCloud Photos on the web, select a photo and choose Download. Apple describes the Most Compatible option as JPEG for photos, and Unmodified Original as the file in its captured format.</li>' +
      '<li><b>Desktop apps.</b> CopyTrans HEIC for Windows and iMazing HEIC Converter add a convert option to your PC. You install software, so check each licence and download it only from the maker site.</li>' +
      '</ul>' +
      '<p>Photos and Paint convert one file at a time. For a folder of photos, a batch tool saves time.</p>' +
      '<h2 id="versions">Windows 10 or Windows 11</h2>' +
      '<p>Both versions get the add-ons from the Microsoft Store, so the steps above match. Microsoft ended support for Windows 10 on 14 October 2025, which means that version no longer receives security updates. If your PC still runs Windows 10, a browser converter lets you handle HEIC photos without installing more software on it.</p>' +
      '<h2 id="changes">What changes after the conversion</h2>' +
      '<ul>' +
      '<li><b>File size.</b> A JPG is often larger than the HEIC it came from. The Quality choice lets you trade size for detail.</li>' +
      '<li><b>Metadata.</b> The tool writes the JPG from the picture pixels, so it does not copy the original EXIF data, such as the GPS location. That helps when you share photos, and it matters if you need the shooting date inside the file.</li>' +
      '<li><b>Rotation.</b> The tool applies the photo orientation, so portrait shots come out upright.</li>' +
      '<li><b>Wrong file names.</b> The tool reads the file contents, so a JPG that an app renamed to .HEIC still converts.</li>' +
      '<li><b>Huge photos.</b> The tool stops at 100 megapixels and tells you which file it skipped.</li>' +
      '</ul>' +
      '<h2 id="privacy">Do my photos upload?</h2>' +
      '<p>No. HEIC to JPG decodes and converts the photos in your browser, on your device. The first conversion downloads a small decoder library, and your photos never travel with it. You can confirm this in the Network tab of your browser developer tools.</p>',
    faq: [
      ['Why can I not open HEIC files on Windows?', 'Windows needs the HEIF Image Extensions and the HEVC Video Extensions from the Microsoft Store to read HEIC. Without them, many apps and sites cannot open the file. Converting the photo to JPG avoids the problem.'],
      ['What is the quickest way to convert HEIC to JPG?', 'Open HEIC to JPG, add your photos and click Convert to JPG. The conversion runs in your browser, so you need no software and the photos are not uploaded.'],
      ['Can I convert many HEIC photos at once?', 'Yes. Add as many photos as you like. The tool gives you each JPG, or all of them in one ZIP file.'],
      ['Is it free to open HEIC on Windows?', 'HEIF Image Extensions is free, but HEIC photos also need HEVC Video Extensions, which costs $0.99 in the US Microsoft Store. Converting the photos to JPG in your browser is free.'],
      ['How do I make my iPhone save JPG instead of HEIC?', 'Go to Settings, Camera, Formats and choose Most Compatible. Alternatively, go to Settings, Photos and set Transfer to Mac or PC to Automatic, so the phone converts photos as it copies them.'],
      ['Does converting HEIC to JPG lose quality?', 'A JPG is a lossy format, so the conversion compresses the photo again. At the High setting the difference is hard to see. Choose HEIC to PNG if you need a lossless copy.'],
      ['Does the converted photo keep its location data?', 'No. The tool writes the JPG from the picture pixels and does not copy EXIF data such as the GPS location or the camera model.']
    ],
    sources: [
      { n: 'Apple Support: Using HEIF or HEVC media on Apple devices', u: 'https://support.apple.com/116944' },
      { n: 'Apple Support: Download photos and videos from iCloud.com', u: 'https://support.apple.com/guide/icloud-web-only/mmb5dbaf376f/icloud' },
      { n: 'Microsoft Store: HEIF Image Extensions', u: 'https://apps.microsoft.com/detail/9PMMSR1CGPWG' },
      { n: 'Microsoft Store: HEVC Video Extensions', u: 'https://apps.microsoft.com/detail/9nmzlz57r3t7' },
      { n: 'Microsoft Support: Windows 10 support has ended on October 14, 2025', u: 'https://support.microsoft.com/en-us/windows/windows-10-support-ends-on-october-14-2025-2ca8b313-1946-43d3-b55c-2b95b107f281' }
    ],
    tools: ['heic-to-jpg', 'heic-to-png', 'compress-image', 'resize-image']
  },
  {
    slug: 'convert-excel-to-csv',
    title: 'How to Convert Excel to CSV Without Losing Data',
    seoTitle: 'Convert Excel to CSV: What You Keep and Lose',
    h1: 'How to convert Excel to CSV without losing data',
    meta: 'Convert Excel to CSV in your browser and know what changes: one file per sheet, values instead of formulas, and how zeros, dates and numbers export.',
    published: '2026-11-24',
    updated: '2026-11-24',
    readMin: 5,
    answer: 'To convert Excel to CSV, open XLS Converter, add your workbook, choose CSV and download the result. A CSV holds one sheet and stores values instead of formulas, so the tool saves each sheet as its own file. Check dates, formatted numbers and leading zeros before you import the result.',
    body:
      '<h2 id="changes">What changes when you save Excel as CSV</h2>' +
      '<p>A CSV file is plain text. It cannot hold several sheets, formulas, colours or charts. Microsoft says the same: the CSV formats save only the active sheet, and a text format removes formatting. We tested what the XLS Converter writes, so the table below shows real results.</p>' +
      '<div class="tbl-wrap"><table><thead><tr><th>In your workbook</th><th>In the CSV file</th></tr></thead><tbody>' +
      '<tr><td>Two sheets, Sales and Notes</td><td>Two files: report-Sales.csv and report-Notes.csv</td></tr>' +
      '<tr><td>A formula, =C2*D2</td><td>Its calculated value, 28.5</td></tr>' +
      '<tr><td>Text 00123, and a number 456 shown as 00456</td><td>00123 and 00456, exactly as displayed</td></tr>' +
      '<tr><td>A number shown as 1,234.50</td><td>"1,234.50", with the comma, inside quotes</td></tr>' +
      '<tr><td>A date shown as 15/01/2026</td><td>15/01/2026, the displayed text</td></tr>' +
      '<tr><td>Smith, John and Say "hello"</td><td>"Smith, John" and "Say ""hello"""</td></tr>' +
      '<tr><td>Zo&euml; and Z&uuml;rich</td><td>Kept, in UTF-8 with a byte order mark</td></tr>' +
      '</tbody></table></div>' +
      '<h2 id="how">How to convert Excel to CSV</h2>' +
      '<ol>' +
      '<li>Open <a href="/xls-converter">XLS Converter</a> and add your .xlsx, .xls or .ods file.</li>' +
      '<li>Under <em>Convert to</em>, choose <em>CSV (.csv)</em>.</li>' +
      '<li>Click <em>Convert</em>.</li>' +
      '<li>Download each CSV file, or download all of them as one ZIP.</li>' +
      '</ol>' +
      '<p>A workbook with one sheet gives report.csv. A workbook with several sheets gives one file per sheet, named after the workbook and the sheet, such as report-Sales.csv.</p>' +
      '<h2 id="problems">Four problems to check before you import</h2>' +
      '<ul>' +
      '<li><b>Leading zeros.</b> Excel removes leading zeros from numbers you type. Microsoft advises formatting the column as Text first, or rebuilding the zeros with the TEXT function. The tool exports what the cell displays, so zeros you can see stay in the CSV.</li>' +
      '<li><b>Thousands separators.</b> A number that displays as 1,234.50 exports with its comma, inside quotes. Set the cells to a plain Number format without separators before you convert.</li>' +
      '<li><b>Dates.</b> The CSV holds the date as text in your display format, so 05/06/2026 can mean two different days. Switch the column to yyyy-mm-dd before you convert.</li>' +
      '<li><b>Formulas.</b> The CSV keeps the result and loses the formula. Keep the original .xlsx as your master copy.</li>' +
      '</ul>' +
      '<h2 id="open">Opening the CSV in Excel again</h2>' +
      '<p>The file starts with a UTF-8 byte order mark. This helps Excel recognise accents and other non-English letters. Excel may still show long numbers in scientific notation, so format those columns as Text before you import.</p>' +
      '<h2 id="privacy">Does the workbook upload?</h2>' +
      '<p>No. XLS Converter runs on your device, in your browser. In our test on 24 November 2026, the conversion made no network requests and sent no data out, because the page had already loaded its spreadsheet library. On a fresh visit, the first conversion downloads that library, and your file never travels with it.</p>',
    faq: [
      ['Can a CSV file hold more than one sheet?', 'No. A CSV holds one sheet. XLS Converter saves each sheet as its own CSV file and lets you download all of them as one ZIP.'],
      ['Does the CSV keep my formulas?', 'No. The CSV stores the calculated value, such as 28.5, and not the formula behind it. Keep the original workbook if you need the formulas.'],
      ['Why did my leading zeros disappear?', 'Excel removes leading zeros from numbers by default. Format the column as Text before you type the values. The tool exports exactly what each cell displays.'],
      ['Why does my number have a comma and quotes?', 'The CSV stores the displayed text, so a number with a thousands separator keeps its comma. The quotes stop that comma from splitting the field.'],
      ['Which files can the tool read?', 'The tool reads .xlsx, .xls, .csv and .ods files, and converts them to XLSX, XLS, CSV, ODS or HTML.'],
      ['Does the tool upload my workbook?', 'No. The tool runs in your browser, on your device. You can confirm this in the Network tab of your developer tools.']
    ],
    sources: [
      { n: 'Microsoft Support: Save a workbook to text format (.txt or .csv)', u: 'https://support.microsoft.com/en-us/excel/save-a-workbook-to-text-format-txt-or-csv' },
      { n: 'Microsoft Support: Save a workbook in another file format', u: 'https://support.microsoft.com/en-us/excel/save-a-workbook-in-another-file-format' },
      { n: 'Microsoft Support: TEXT function', u: 'https://support.microsoft.com/en-us/excel/functions/text-function' }
    ],
    tools: ['xls-converter', 'csv-to-json', 'excel-to-pdf', 'pdf-to-excel']
  },
  {
    slug: 'compress-video-for-email',
    title: 'How to Compress a Video for Email',
    seoTitle: 'Compress a Video for Email Under 25 MB',
    h1: 'How to compress a video for email',
    meta: 'Get a video under your email limit: check the limit, work out the size you need, then compress it in your browser. Steps, a size formula and a privacy check.',
    published: '2026-11-23',
    updated: '2026-12-13',
    readMin: 5,
    answer: 'To compress a video for email, check your limit first. Gmail allows up to 25 MB of attachments for personal accounts. Then lower the resolution and raise the compression until the file fits with room to spare. Compress Video on TinyWow Now does this in your browser, so your video never uploads.',
    body:
      '<h2 id="limit">Know your limit before you compress</h2>' +
      '<p>Gmail lets you attach up to 25 MB in total on a personal account. When you attach more, Gmail adds a Google Drive link instead. Work and school accounts differ, because the Google Workspace administrator sets their limits. Other providers set their own limits, so check yours before you start.</p>' +
      '<p>Email adds overhead to every attachment, so the message grows larger than the file. As a rule of thumb, aim for 15 to 18 MB when the limit is 25 MB. This margin is our own advice, not a figure from Google.</p>' +
      '<h2 id="maths">Work out the size your video needs</h2>' +
      '<p>A video file grows with its bitrate and its length. Multiply the size you want in megabytes by 8, then divide by the length in seconds. The answer is the average bitrate, in megabits per second, that fits.</p>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Video length</th><th>Target size</th><th>Average bitrate that fits</th></tr></thead><tbody>' +
      '<tr><td>1 minute (60 s)</td><td>18 MB</td><td>2.4 Mbps (18 &times; 8 &divide; 60)</td></tr>' +
      '<tr><td>3 minutes (180 s)</td><td>18 MB</td><td>0.8 Mbps (18 &times; 8 &divide; 180)</td></tr>' +
      '<tr><td>5 minutes (300 s)</td><td>18 MB</td><td>0.48 Mbps (18 &times; 8 &divide; 300)</td></tr>' +
      '</tbody></table></div>' +
      '<p>Compress Video applies this maths for you when you type a target size. The table shows why a longer video needs a lower bitrate, which means a smaller picture or stronger compression.</p>' +
      '<h2 id="how">How to compress a video for email</h2>' +
      '<ol>' +
      '<li>Open <a href="/compress-video">Compress Video</a> and add your file.</li>' +
      '<li>Type your size in <em>Target size (MB)</em>, such as 18, or tap a preset. The tool then picks the bitrate for you.</li>' +
      '<li>Set <em>Resolution</em> to Max 720p or Max 480p if you want to cap the picture size. Small targets lower the resolution on their own.</li>' +
      '<li>Click <em>Compress video</em>, then read the sizes before and after.</li>' +
      '<li>Download the MP4 and check that it plays. If the tool marks it as missing the target, follow the next section.</li>' +
      '</ol>' +
      '<p>The tool compresses with H.264 video and AAC audio, and it never scales a video up. With a target size, it works out the bitrate from your video length. It then adjusts the bitrate over up to three passes and keeps the largest result that fits. It counts 1 MB as 1,000,000 bytes, so the file also fits limits that count the other way. Without a target, Balanced uses H.264 CRF 28 and Strong uses CRF 32. A higher number gives a smaller file with more visible loss.</p>' +
      '<p>We tested target sizes on 23 November 2026 with short test clips. A 0.5 MB target gave a 0.49 MB file, which is 98 percent of the target. A 0.25 MB target gave 89 percent, and the tool lowered the picture size to reach it. A clip that was already smaller than the target stayed unchanged. An extreme target of 0.12 MB for a five-second clip stayed out of reach, and the tool said so. Results on real footage vary, so always check the size.</p>' +
      '<h2 id="shrink">What shrinks a video the most</h2>' +
      '<ul>' +
      '<li><b>A shorter video.</b> Every second you cut removes data. Use <a href="/trim-video">Trim Video</a> to keep only the part you need.</li>' +
      '<li><b>A lower resolution.</b> A 1280 &times; 720 picture holds 921,600 pixels, against 2,073,600 at 1920 &times; 1080. That is more than half fewer pixels to store. <a href="/resize-video">Resize Video</a> does only this step.</li>' +
      '<li><b>Stronger compression.</b> Move from Balanced to Strong when the picture still looks good at the smaller size.</li>' +
      '</ul>' +
      '<p>A ZIP file does not help. Video already uses compression, so a ZIP barely shrinks it and only bundles files.</p>' +
      '<h2 id="too-big">When compression is not enough</h2>' +
      '<p>If you only need the sound, <a href="/blog/extract-audio-from-video">extract the audio from the video</a> and send that instead.</p><p>Share a link instead. Gmail turns large attachments into Google Drive links, and you can upload the file to any cloud storage and send its link. The tool refuses files over about 700 MB, so trim a long recording first or share it as a link.</p>' +
      '<p>Sending the video on WhatsApp instead? Its limits differ by platform and change over time, so read the current WhatsApp help page for your device before you compress.</p>' +
      '<h2 id="privacy">Does the video upload?</h2>' +
      '<p>No. Compress Video runs on your device, in your browser. The first run downloads a video engine of about 30 MB, and your browser keeps it for next time. You can check this yourself with the Network tab, as our guide to <a href="/blog/merge-pdf-without-uploading">merging PDF files without uploading them</a> explains.</p>' +
      '<p>We ran this check on 23 November 2026 with a short test clip. The tool made four requests, all downloads of its own video engine files, and no request that sent data out. The compression finished in five seconds on a four-second clip, and longer videos take longer.</p>',
    faq: [
      ['What size should a video be for email?', 'It must fit your provider limit with room to spare. Gmail allows 25 MB in total for personal accounts, and Workspace administrators set their own limits for work and school accounts.'],
      ['How do I send a video that is too big for email?', 'Compress it with Compress Video, or share a link. Gmail adds a Google Drive link automatically when your attachments exceed 25 MB.'],
      ['Does compressing a video reduce its quality?', 'Yes, a little. The tool uses lossy H.264 compression, and stronger levels and lower resolutions show more loss. Keep your original file.'],
      ['Which format should I send?', 'Send an MP4 with H.264 video and AAC audio, because it plays on nearly every device. Compress Video saves an MP4.'],
      ['Can I set a target size such as 20 MB?', 'Yes. Type it in Target size (MB). The tool aims for it with up to three passes and keeps the largest result that fits. It does not promise an exact size, so check the result.'],
      ['Does the tool upload my video?', 'No. The tool runs in your browser, on your device. You can confirm this in the Network tab of your developer tools.']
    ],
    sources: [
      { n: 'Gmail Help: Send attachments with your Gmail message', u: 'https://support.google.com/mail/answer/6584' },
      { n: 'WhatsApp Help Center: How to send media, contacts, or location', u: 'https://faq.whatsapp.com/453914586839706/' },
      { n: 'Chrome for Developers: Inspect network activity', u: 'https://developer.chrome.com/docs/devtools/network/' }
    ],
    tools: ['compress-video', 'trim-video', 'resize-video', 'convert-video']
  },
  {
    slug: 'merge-pdf-without-uploading',
    title: 'How to Merge PDF Files Without Uploading Them',
    seoTitle: 'Merge PDF Files Without Uploading Them',
    h1: 'How to merge PDF files without uploading them',
    meta: 'Merge PDFs privately: use a tool that runs in your browser, check for uploads in the Network tab, or merge offline. Steps, a privacy check and free options.',
    published: '2026-11-23',
    updated: '2026-11-23',
    readMin: 5,
    answer: 'To merge PDF files without uploading them, use a tool that runs in your browser, such as Merge PDF, or a program on your own computer. Add your files, set the order, click merge and download merged.pdf. You can prove that nothing uploads by watching the Network tab in your browser developer tools while you merge.',
    body:
      '<h2 id="why">Why it matters where your PDF goes</h2>' +
      '<p>PDFs often hold the documents you least want to leak: contracts, ID scans, bank statements, medical reports and exam forms. Many online mergers work by sending your files to their server, merging them there and sending the result back. Most promise to delete the files afterwards, but then you are relying on their policy and their security. A tool that runs in your browser avoids the question, because your files never leave your device.</p>' +
      '<h2 id="how">How to merge PDFs in your browser</h2>' +
      '<ol>' +
      '<li>Open <a href="/merge-pdf">Merge PDF</a> and drag in two or more files, or click <em>Choose files</em>.</li>' +
      '<li>Put the files in the order you want. The up and down arrows move a file, and the merged pages follow the list from top to bottom.</li>' +
      '<li>Click <em>Merge PDF</em>.</li>' +
      '<li>Download <b>merged.pdf</b>.</li>' +
      '</ol>' +
      '<p>The tool copies pages as they are, so text stays selectable and images keep their original quality. It sets no fixed limit on the number of files. Your device memory sets the practical limit, and a few dozen normal documents merge without trouble on most computers.</p>' +
      '<h2 id="verify">How to check that nothing is uploaded</h2>' +
      '<p>Do not take a "no upload" label on trust, including ours. You can test it in about a minute:</p>' +
      '<ol>' +
      '<li>Open the merge page and press <b>F12</b> to open your browser developer tools, then go to the <b>Network</b> tab.</li>' +
      '<li>Clear the list, then merge two files.</li>' +
      '<li>Look at the requests. The first time you use the tool you may see one request for a library script, which is code coming into your browser. You should not see a request that sends your PDF out, such as a POST or PUT carrying a payload the size of your files.</li>' +
      '</ol>' +
      '<p>We ran this check ourselves on 23 November 2026. Merging two PDFs made a single request, the download of the open-source pdf-lib library, and no request that sent any data out. The merged file had both pages, and the text on each page was still selectable.</p>' +
      '<h2 id="options">Three ways to merge without uploading</h2>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Option</th><th>Where your files go</th><th>Install needed</th><th>Good for</th></tr></thead><tbody>' +
      '<tr><td><b>Browser tool</b> (<a href="/merge-pdf">Merge PDF</a>)</td><td>Stay on your device</td><td>No</td><td>Quick merges on any computer or phone</td></tr>' +
      '<tr><td><b>Desktop program</b> (PDFsam)</td><td>Stay on your device</td><td>Yes</td><td>Regular or heavy use</td></tr>' +
      '<tr><td><b>Preview</b> on a Mac</td><td>Stay on your device</td><td>No, it is built in</td><td>Mac users merging a few files</td></tr>' +
      '</tbody></table></div>' +
      '<p>PDFsam is an open-source desktop program, so you can check how it works. On a Mac, Apple\'s guide to Preview describes dragging a PDF file from the Finder into the thumbnail sidebar of an open document to combine them. Preview saves changes automatically, so duplicate your originals first if you want to keep them.</p>' +
      '<h2 id="tips">Tips for a clean merge</h2>' +
      '<ul>' +
      '<li><b>Remove pages you do not need first.</b> Use <a href="/split-pdf">Split PDF</a> to extract only the page ranges you want, then merge the extracts.</li>' +
      '<li><b>Straighten sideways pages.</b> Fix them with <a href="/rotate-pdf">Rotate PDF</a> before you merge.</li>' +
      '<li><b>Think before compressing.</b> When the merged file is too big, <a href="/compress-pdf">Compress PDF</a> shrinks scans and photo-heavy documents, but it turns pages into images. You cannot select text in the compressed copy, so keep the uncompressed merged file too.</li>' +
      '<li><b>Unlock protected files first.</b> The tool cannot merge a password-protected PDF, so remove the password in the app that created it. The tool names the file that needs unlocking.</li>' +
      '</ul>',
    faq: [
      ['Is it safe to merge PDFs online?', 'It depends on the tool. Many sites upload your files to a server, so you rely on their deletion policy. A tool that runs in your browser keeps the files on your device. You can check this yourself in the Network tab of your developer tools.'],
      ['Does merging reduce the quality of my PDFs?', 'No. The tool copies pages as they are, so text stays selectable and images keep their original quality.'],
      ['Can I merge password-protected PDFs?', 'No. Remove the password in the app that created the file, then merge. The tool names the file that needs unlocking.'],
      ['How many PDFs can I merge at once?', 'There is no fixed limit. The practical limit is your device memory, and a few dozen normal documents merge without trouble on most computers.'],
      ['Can I change the order of the files?', 'Yes. Use the up and down arrows next to each file before you click Merge PDF. The merged pages follow the order of the list.'],
      ['Does it work on a phone?', 'Yes, in a modern phone browser. Large files depend on your phone memory, so a big merge may run better on a computer.']
    ],
    sources: [
      { n: 'pdf-lib: create and modify PDF documents in JavaScript', u: 'https://pdf-lib.js.org/' },
      { n: 'Chrome for Developers: Inspect network activity', u: 'https://developer.chrome.com/docs/devtools/network/' },
      { n: 'Apple Support: Combine PDFs in Preview on Mac', u: 'https://support.apple.com/guide/preview/combine-pdfs-prvw43696/mac' },
      { n: 'PDFsam: open-source PDF split and merge', u: 'https://pdfsam.org/' }
    ],
    tools: ['merge-pdf', 'split-pdf', 'rotate-pdf', 'compress-pdf']
  },
  {
    slug: 'compress-image-to-100kb',
    title: 'How to Compress an Image to 100 KB, 50 KB or 20 KB',
    seoTitle: 'Compress Image to 100 KB, 50 KB or 20 KB',
    h1: 'How to compress an image to 100 KB, 50 KB or 20 KB',
    meta: 'Crop, shrink the pixel width, then lower JPG quality. A step-by-step way to get a photo under 100 KB, 50 KB or 20 KB for a form upload, free and private.',
    published: '2026-11-21',
    updated: '2026-11-21',
    readMin: 6,
    answer: 'To get a photo under 100 KB, crop it and reduce its width to about 1,000 to 1,200 pixels. Then save it as a JPG at roughly 70 to 80 percent quality. Cutting pixels does most of the work, and lowering quality alone rarely shrinks a phone photo that far without visible damage. The Compress Image tool on TinyWow Now does this for you. Type a target size such as 100 KB, and the tool finds the best quality that fits. It runs in your browser, so your photo never uploads.',
    body:
      '<h2 id="why">Why the quality slider alone is not enough</h2>' +
      '<p>A JPG stores colour information for the pixels in the picture, so the more pixels it has, the bigger the file. A typical phone photo is 4000 by 3000 pixels, which is 12,000,000 pixels, and files like that are commonly several megabytes. A version 1200 pixels wide (1200 by 900) has about 1,080,000 pixels, roughly eleven times fewer. At 800 by 600 it has 480,000, twenty-five times fewer.</p>' +
      '<p>That is why the reliable order is: <b>crop, then shrink the pixel size, then lower the quality</b>. If you only drag the quality down, you end up with a full-size picture that is full of blocky artefacts and still too heavy.</p>' +
      '<h2 id="steps">Step by step: get an image under your size limit</h2>' +
      '<ol>' +
      '<li><b>Read the rules on the form.</b> Note the maximum file size and the pixel size, if the form gives one. Note the formats it accepts (usually JPG) and whether it sets a minimum size too.</li>' +
      '<li><b>Crop first.</b> Open <a href="/crop-image">Crop Image</a> and remove everything you do not need. For a passport-style photo, keep the head and shoulders. For a signature, crop tightly around the ink. Less area means fewer pixels to store.</li>' +
      '<li><b>Let the tool hit your limit.</b> Open <a href="/compress-image">Compress Image</a>, drop your file and type your limit in <em>Target size</em>, or tap the 20, 50, 100 or 200 KB button. The tool finds the highest quality that fits under that size and shrinks the pixel size only when it has to. It counts 1 KB as 1,000 bytes, so the result also fits under forms that count 1,024.</li>' +
      '<li><b>Check the result.</b> Under <em>Compressed</em> you can see the new size next to the original. If the tool marks a file as <em>Over target</em>, crop it tighter or choose a slightly larger target.</li>' +
      '<li><b>Prefer to control it yourself?</b> Leave Target size empty, open <em>Advanced options</em>, set <em>Max width</em> from the table below, choose <em>JPG</em> as the output format and start the quality at 80%. Lower the quality by 5 at a time. Below about 65%, reduce the max width instead, because quality that low shows artefacts around edges and text.</li>' +
      '</ol>' +
      '<h2 id="targets">Starting points for 200 KB, 100 KB, 50 KB and 20 KB</h2>' +
      '<div class="tbl-wrap"><table><thead><tr><th>Target size</th><th>Max width to try</th><th>Starting quality</th><th>Tip</th></tr></thead><tbody>' +
      '<tr><td><b>200 KB</b></td><td>1600 px</td><td>80%</td><td>Fine for most photo uploads</td></tr>' +
      '<tr><td><b>100 KB</b></td><td>1200 px</td><td>75 to 80%</td><td>Crop first if the subject is small in the frame</td></tr>' +
      '<tr><td><b>50 KB</b></td><td>800 px</td><td>70%</td><td>A plain background compresses much better than a busy one</td></tr>' +
      '<tr><td><b>20 KB</b></td><td>The size the form asks for</td><td>65 to 70%</td><td>Passport-style photos and signatures are usually small to begin with</td></tr>' +
      '</tbody></table></div>' +
      '<p>If you use the Target size box, the tool picks the quality and width for you. These are starting points for doing it by hand, and are not guarantees. The final size depends on the picture: a photo with a plain wall behind the subject compresses far more than a crowded street scene. Always read the size shown after compression before you upload.</p>' +
      '<h2 id="signatures">Signatures and photos with text</h2>' +
      '<p>Lossy JPG compression struggles with sharp edges and text, because it smears them. web.dev warns that high-contrast text and line art are prone to artefacts. For a signature, crop tightly, keep the pixel size the form asks for, and avoid low quality. Signature fields are often stricter than photo fields, so check whether yours says 10 KB or 20 KB. If the form accepts PNG, a clean scan on a plain white background can sometimes shrink more as a PNG than as a JPG. Compare both.</p>' +
      '<h2 id="mistakes">Common mistakes that make the file bigger or worse</h2>' +
      '<ul>' +
      '<li><b>Compressing the same file again and again.</b> Each lossy pass discards more detail. Go back to your original and make one careful pass.</li>' +
      '<li><b>Using PNG for a photo.</b> PNG is lossless, so the quality slider has no effect on it and photos stay large. Switch the output to JPG or WebP.</li>' +
      '<li><b>Enlarging a small image.</b> Making it bigger adds pixels but no detail, and the file grows.</li>' +
      '<li><b>Going under the minimum.</b> Some forms reject images that are too small in pixels or too light in size. Check both limits.</li>' +
      '</ul>' +
      '<h2 id="privacy">Is it safe to compress a passport photo online?</h2>' +
      '<p>It depends on the tool. Many online compressors upload your file to a server, which matters for ID photos and signatures. A browser-based tool processes the file on your own device instead. TinyWow Now works this way, and you can check it yourself instead of taking our word for it:</p>' +
      '<ol>' +
      '<li>Open the Compress Image page and press <b>F12</b> to open your browser\'s developer tools.</li>' +
      '<li>Go to the <b>Network</b> tab and clear it.</li>' +
      '<li>Compress a photo. You should see no request that carries your image to another server.</li>' +
      '</ol>' +
      '<p>We ran this check ourselves on 21 November 2026: compressing a test image (261 KB down to 137 KB) made no network requests.</p>',
    faq: [
      ['How do I compress an image to 100 KB without losing quality?', 'Strictly speaking, JPG compression always discards some data, so nothing at that size is truly lossless. You can avoid visible loss by cropping, reducing the width to what the form needs and keeping the quality around 75 to 80 percent. At normal viewing size most photos look the same as the original.'],
      ['Why is my image still over the limit after compressing?', 'Usually because the pixel size is still too large. Reduce the Max width first, then fine-tune the quality. Also check that the output format is JPG, since PNG does not shrink with the quality slider.'],
      ['Can I set an exact target size like 100 KB?', 'Yes. Type it in the Target size box on Compress Image, or tap 20, 50, 100 or 200 KB. The tool finds the highest quality that fits and reduces the pixel size only if it has to. When you set a target, the tool saves PNG images as JPG. We tested targets of 200, 100, 50 and 20 KB on a large 4000 by 3000 test image, and every result came in under its target.'],
      ['Will a 50 KB image look blurry?', 'On screen at normal size, a photo of about 800 pixels wide at 70 percent quality usually looks fine. Fine text, thin lines and large print sizes are where the loss shows.'],
      ['What is the difference between KB and MB?', 'A megabyte is about 1,000 kilobytes, or 1,024 in some systems. A 2 MB photo is therefore roughly 2,000 KB, and it has to lose about 95 percent of its size to fit under 100 KB.'],
      ['Does the tool upload my image when I compress it here?', 'No. The compression runs in your browser, and you can confirm that in the Network tab of your developer tools, as described above.']
    ],
    sources: [
      { n: 'web.dev: Image performance (Learn Performance)', u: 'https://web.dev/learn/performance/image-performance' },
      { n: 'web.dev: Image formats, JPEG (Learn Images)', u: 'https://web.dev/learn/images/jpeg/' },
      { n: 'web.dev: Use srcset to automatically choose the right image', u: 'https://web.dev/articles/use-srcset-to-automatically-choose-the-right-image' }
    ],
    tools: ['compress-image', 'crop-image', 'resize-image', 'image-to-jpg']
  }
];
