/* Format pages for the Extract Audio engine: /mp4-to-mp3, /mov-to-mp3, /mkv-to-mp3.
   Each page presets the tool (MP3 chosen, input format named first) and carries its own tested numbers.
   Every figure below comes from a real run of the live tool on a Windows 10 PC on 18 December 2026. */
'use strict';
const T = (head, rows) => '<div class="tbl-wrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
  rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const HEAD = ['Saved as', 'Size', 'Audio bitrate', 'Time'];
const TIMING = '<p class="tbl-note">Time runs from the click to the finished file, and the first click of each run includes loading the converter.</p>';

module.exports = [
  {
    slug: 'mp4-to-mp3',
    ext: '.mp4',
    name: 'MP4 to MP3',
    title: 'MP4 to MP3 Converter, Free and Private',
    meta: 'Convert MP4 to MP3 free in your browser. No upload, no sign-up. Pick 96 to 320 kbps or keep the original AAC sound, with sizes from our own tests.',
    answer: 'Convert MP4 to MP3 in your browser. Add an MP4, keep MP3 selected, and click Extract audio. The video never leaves your device. You can pick a bitrate from 96 to 320 kbps, or save the original sound without re-encoding.',
    drop: ['Drop an MP4 video here', 'or click to browse. Other video formats work too.'],
    steps: ['Add your MP4 file.', 'Leave MP3 selected, or pick a bitrate such as 128 kbps.', 'Click Extract audio, then download the MP3.'],
    sections: [
      ['What happens to the sound', '<p>The sound inside an MP4 is usually AAC. MP3 is a different codec, so the tool decodes the AAC and encodes it again as MP3. That second encode is lossy, which means it throws away a little more detail.</p>' +
        '<p>Original sound avoids that step. It copies the AAC track into an .m4a file without touching it.</p>'],
      ['Our MP4 test', '<p>We used one MP4 that is 3 minutes long and 45.31 MB. It holds H.264 video and stereo AAC sound at 102.8 kbps. We saved its sound four ways.</p>' +
        T(HEAD, [['MP3, Standard', '2.21 MB', 'about 103 kbps', '8.1 s'], ['MP3, 96 kbps', '2.06 MB', '96 kbps', '9.6 s'], ['MP3, 320 kbps', '6.87 MB', '320 kbps', '9.1 s'], ['Original sound (.m4a)', '2.24 MB', '102.8 kbps, unchanged', '2.9 s']]) + TIMING +
        '<p>The 320 kbps file is three times larger than the original sound, yet it holds no extra detail. The source track only ever had about 103 kbps to give. We did not run listening tests, so we make no claim about how the files sound.</p>'],
      ['MP3 or Original sound for an MP4?', '<p>Choose MP3 when the file must play everywhere, such as on a car stereo or an old player. Choose Original sound when you want the exact audio of the video and your player accepts .m4a.</p>' +
        '<p>In our test, the copied track matched the source track when we compared checksums.</p>']
    ],
    limits: ['The tool refuses files over about 2 GB, and a phone may struggle with a large one.', 'The first use downloads a converter of about 30 MB, so the first run takes longer.', 'If the MP4 has several audio tracks, the tool uses the first one.', 'The tool stops with a message when the MP4 has no sound.'],
    faq: [
      ['Does converting MP4 to MP3 lower the quality?', 'Yes, a little. The sound in most MP4 files is AAC, and MP3 needs a second lossy encode. At the Standard setting our test file came out near the bitrate of the original track. Choose Original sound if you want no loss at all.'],
      ['Why is my MP3 bigger than the sound inside the MP4?', 'You probably chose a high bitrate. In our test a 320 kbps MP3 took 6.87 MB, while the AAC track inside the MP4 took 2.24 MB. A higher bitrate does not add detail that the video never had.'],
      ['How long does it take to convert an MP4 to MP3?', 'Our 3 minute MP4 finished in about 8 to 10 seconds on a Windows 10 PC, with the converter loading included. Longer videos and phones take longer.'],
      ['Can I convert an MP4 that has no sound?', 'No. The tool tells you that the video has no audio track.']
    ]
  },
  {
    slug: 'mov-to-mp3',
    ext: '.mov',
    name: 'MOV to MP3',
    title: 'MOV to MP3 Converter, Free and Private',
    meta: 'Convert an MOV video to MP3 free in your browser, with no upload. Tested with an HEVC MOV, with sizes for MP3, M4A and the original sound.',
    answer: 'Convert MOV to MP3 in your browser. Add an MOV file, keep MP3 selected, and click Extract audio. The tool reads only the sound, so it does not decode the picture, and the video stays on your device.',
    drop: ['Drop an MOV video here', 'or click to browse. Other video formats work too.'],
    steps: ['Add your MOV file.', 'Leave MP3 selected, or choose M4A or Original sound.', 'Click Extract audio, then download the file.'],
    sections: [
      ['Does the tool decode the picture?', '<p>No. The tool asks the converter for the sound only, so the tool ignores the video stream. That matters for MOV files, because phones often record them with HEVC (H.265) video, which is heavy to decode.</p>' +
        '<p>In our test an HEVC MOV took 9.1 seconds to become an MP3. A same-length H.264 MP4 took 8.1 seconds.</p>'],
      ['Our HEVC MOV test', '<p>We made a 3 minute MOV that is 32.11 MB. It holds HEVC video at 720p and stereo AAC sound at 185 kbps. We saved its sound three ways.</p>' +
        T(HEAD, [['MP3, Standard', '2.69 MB', 'about 125 kbps', '9.1 s'], ['M4A, Standard', '4.02 MB', 'about 186 kbps', '17.8 s'], ['Original sound (.m4a)', '4.01 MB', '185 kbps, unchanged', '3.0 s']]) + TIMING +
        '<p>The copied track matched the source track when we compared checksums.</p>'],
      ['What we did not test', '<p>We have not tested a real iPhone recording, a QuickTime screen recording, HDR or Dolby Vision files, ProRes, or Safari on any device. We built the test file on a computer with an HEVC encoder. Treat it as a stand-in for a phone video, not proof of how a phone file behaves.</p>'],
      ['MP3 or Original sound for a MOV?', '<p>The Standard MP3 was smaller than the original track here, at 2.69 MB against 4.01 MB, because the original sound ran at 185 kbps. Choose MP3 for a smaller file that plays anywhere. Choose Original sound to keep the track exactly as recorded.</p>']
    ],
    limits: ['The tool refuses files over about 2 GB, and a phone may struggle with a large one.', 'The first use downloads a converter of about 30 MB.', 'We tested on a Windows 10 computer only, not on Safari or an iPhone.', 'If the MOV has several audio tracks, the tool uses the first one.'],
    faq: [
      ['Does the tool decode the HEVC video in an MOV?', 'No. It reads the sound track and skips the picture, so the video codec does not slow the conversion. Our HEVC test took about as long as our MP4 test of the same length.'],
      ['Will MOV to MP3 work on my iPhone?', 'We do not know yet. We tested only on a Windows 10 computer, and we have not run the tool in Safari or on an iPhone.'],
      ['Should I pick MP3 or Original sound for a phone video?', 'Pick MP3 for the widest playback and a smaller file. Pick Original sound to keep the recorded track unchanged. In our MOV test the MP3 was 2.69 MB and the original sound was 4.01 MB.'],
      ['Why does the MP3 come out smaller than the M4A?', 'The Standard MP3 setting aimed at about 125 kbps for this file, while the M4A setting kept near 186 kbps.']
    ]
  },
  {
    slug: 'mkv-to-mp3',
    ext: '.mkv',
    name: 'MKV to MP3',
    title: 'MKV to MP3 Converter, Free and Private',
    meta: 'Convert MKV to MP3 free in your browser, no upload. Tested with an Opus MKV and a two-track MKV, so you know which audio track the tool uses.',
    answer: 'Convert MKV to MP3 in your browser. Add an MKV file, keep MP3 selected, and click Extract audio. The tool always uses the first audio track, and the video stays on your device.',
    drop: ['Drop an MKV video here', 'or click to browse. Other video formats work too.'],
    steps: ['Add your MKV file.', 'Leave MP3 selected, or choose Original sound to keep the track as it is.', 'Click Extract audio, then download the file.'],
    sections: [
      ['Which audio track does the tool use?', '<p>The first one. The tool has no track picker, and it never chooses a track by language or by size.</p>' +
        '<p>We checked this with an MKV that holds two audio tracks: a mono Opus track tagged English, then a stereo AAC track tagged Hindi. The tool gave us the mono Opus track.</p>' +
        '<p>Plain FFmpeg behaves differently. Left to itself, it picked the stereo track in the same file, because it prefers the track with more channels. The tool names the first track on purpose, so the result does not depend on that ranking.</p>'],
      ['Our MKV tests', '<p>The first file is a 3 minute MKV of 45.05 MB, with H.264 video and stereo Opus sound. The second is a 3 minute MKV of 47.41 MB, with H.264 video and the two audio tracks described above.</p>' +
        T(['Test file', 'Saved as', 'Size', 'Time'], [['Opus MKV', 'MP3, Standard', '2.27 MB', '14.7 s'], ['Opus MKV', 'Original sound (.opus)', '2.05 MB', '3.4 s'], ['Two-track MKV', 'MP3, Standard (mono, first track)', '1.99 MB', '9.6 s'], ['Two-track MKV', 'Original sound (.opus)', '1.69 MB', '3.4 s']]) + TIMING +
        '<p>The copied Opus tracks matched the source tracks when we compared checksums.</p>'],
      ['Why Original sound gives an .opus file', '<p>Many MKV files carry Opus sound. FFmpeg refused to write Opus into an .m4a file in our test, so the tool picks a container that fits the codec. Opus goes into an .opus file, and codecs it has no name for go into .mka, which is Matroska audio.</p>' +
        '<p>Not every player opens .opus. If yours does not, choose MP3.</p>'],
      ['How to get the second audio track', '<p>Use FFmpeg on your computer. This command, which we ran on our two-track file, saves the second track as an MP3:</p>' +
        '<pre>ffmpeg -i input.mkv -vn -map 0:a:1 -c:a libmp3lame -q:a 2 output.mp3</pre>' +
        '<p>Change <code>0:a:1</code> to <code>0:a:0</code> for the first track, or <code>0:a:2</code> for the third.</p>']
    ],
    limits: ['The tool refuses files over about 2 GB, and a phone may struggle with a large one.', 'The first use downloads a converter of about 30 MB.', 'The tool uses the first audio track and has no way to pick another one.', 'The tool stops with a message when the MKV has no sound.'],
    faq: [
      ['Which audio track does MKV to MP3 use?', 'The first audio track in the file. In our two-track test that was a mono Opus track, even though the second track was stereo.'],
      ['Can I choose the second audio track of an MKV?', 'Not in this tool. Use FFmpeg on your computer with the option -map 0:a:1, which we tested on our two-track file.'],
      ['Why did Original sound give me an .opus file?', 'Your MKV holds Opus sound, and the tool copies it into an .opus file because an .m4a file cannot take Opus. Choose MP3 if your player cannot open .opus.'],
      ['Does an MKV with subtitles work?', 'The tool saves only the first audio track, so the tool leaves subtitles out. We tested files without subtitles, so we cannot say more.']
    ]
  }
];
