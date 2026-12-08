# Frequently Asked Questions

## Questions About System Requirements and Specifications

### Q. What are the system requirements?

#### CPU Version

Compatible with PCs running Windows, Mac, or Linux.

*Windows: Windows 10, Windows 11

*Mac: macOS 15 (Sequoia) or later

*Linux: Ubuntu 22.04, Ubuntu 24.04

#### GPU Version

Compatible with Windows PCs equipped with a DirectML-compatible GPU and Linux PCs equipped with an NVIDIA GPU.

## Questions About Installation

### Q. I cannot download the installer

Due to browser security features, a warning regarding program safety may appear when downloading and saving files. Please follow the steps below to download it.

#### If the message "can't be downloaded securely" is displayed

1. Hover your mouse pointer over "can't be downloaded securely" in the upper right corner of the screen.
2. Click "..." → "Keep".
3. If you can confirm the file is safe (such as an installer downloaded from the official VOICEVOX website), click "Keep". If you cannot confirm its safety (such as when the provider of the app or file is unknown), click "Cancel". Even for installers downloaded from the VOICEVOX website, the "Publisher" may be listed as "Unknown". If you have confirmed it is safe, please proceed with saving it even if it says "Unknown".

#### If the message "isn't commonly downloaded" or "was blocked because it could harm your device" is displayed

1. Hover your mouse pointer over "isn't commonly downloaded" or "was blocked because it could harm your device" in the upper right corner of the screen.
2. Click "..." → "Keep".
3. The message "Make sure you trust the file you're downloading or its source before you open it." will appear. Click "Show more".
4. If you can confirm the file is safe (such as an installer downloaded from the official VOICEVOX website), click "Keep anyway". If you cannot confirm its safety (such as when the provider of the app or file is unknown), click "Delete". Even for installers downloaded from the VOICEVOX website, the "Publisher" may be listed as "Unknown". If you have confirmed it is safe, please proceed with saving it even if it says "Unknown".

### Q. "Windows protected your PC" is displayed

When trying to run the installer, you may see the message "Windows protected your PC".

This is a message from a feature called Windows SmartScreen (or Windows Defender SmartScreen) that prompts you to verify that the app or file you are about to run is not dangerous.

If you have checked the publisher and confirmed there are no issues, click "More info" in the message and run the installer from the screen that appears.

### Q. Where is the installation folder located?

The default installation locations are as follows:

#### Installation folder for Windows

`C:\Users\(Username)\AppData\Local\Programs\VOICEVOX`

#### Installation folder for Mac

`/Applications/VOICEVOX` or `/Users/(Username)/Applications/VOICEVOX`

#### Installation folder for Ubuntu

`/home/(Username)/.voicevox`

### Q. How do I update the software?

You can update by downloading and reinstalling the latest version from the official website.

### Q. Can I revert to a previous version?

You can obtain previous versions from [here](https://github.com/VOICEVOX/voicevox/releases).

## Questions About Usage

### Q. The pronunciation is different from what I expected

You can change the pronunciation of words by registering them in the dictionary. Try registering the word under Settings → Reading & Accent Dictionary.

### Q. I don't know how to use it

Please check the [How to Use](https://voicevox.hiroshiba.jp/how_to_use) web page or the Help menu inside the software.

If there is anything you don't understand, posting on X (formerly Twitter) with the hashtag `#VOICEVOX` may connect you with users who can share a solution.

### Q. Can I use it on an offline computer?

Yes, you can.

### Q. I want to import/export my dictionary

You can do this from the settings screen of a running engine. While the software is running, open your browser and go to `http://127.0.0.1:[Engine Port Number]/setting` to open the engine settings screen. The default engine port number is `50021`.

## Questions About Bugs and Errors

### Q. I found a bug. Where should I report it?

If you find a bug, we would appreciate it if you could report it on X.

VOICEVOX X Account: [@voicevox_pj](https://x.com/voicevox_pj)

### Q. The display became corrupted after updating

The settings file may be causing an issue. Close the software, delete the settings file at the path below, and try launching it again.

#### Settings file for Windows

`C:\Users\(Username)\AppData\Roaming\voicevox\config.json`

#### Settings file for Mac

`/Users/(Username)/Library/Application Support/voicevox/config.json`

### Q. An error saying the engine failed to start is displayed

If you launch in GPU mode on a PC that does not have a compatible GPU installed, an error will appear.

Please select CPU mode from Settings → Engine.

Additionally, a previously launched engine process may still be running without having shut down properly. In that case, please try restarting your PC.

### Q. An error is displayed when launching in GPU mode

If you launch in GPU mode on a PC that does not have a compatible GPU installed, an error will appear.

Please select CPU mode from Settings → Engine.

If the error appears on a PC that does have a compatible GPU installed, you may have the CPU version installed. Please download the GPU version from the download page.

Also, the Mac version does not support GPU mode.

### Q. No audio is playing

Your usual audio playback device may not be selected.

Please check Settings → Advanced Settings → Playback Device.

If the engine was launched in GPU mode, select CPU mode under Settings → Engine and try again.

### Q. Long text cannot be synthesized/played back

This happens when voice synthesis fails due to insufficient memory. It occurs frequently in GPU mode.

Please use a PC equipped with a GPU that has more memory, or switch to CPU mode.

### Q. Short phrases separated by commas ("、") are sometimes not read aloud

This is a current specification of the speech synthesis engine. Increasing the silence length before and after the phrase may improve this, so please give that a try.

### Q. Where can I check the error logs?

You can check them by clicking Help → Contact → Open Log Folder. Specifically, they are saved in the following folders:

#### Windows

`C:\Users\(Username)\AppData\Roaming\voicevox\logs`

#### Mac

`/Users/(Username)/Library/Logs/voicevox`

### Q. It doesn't work on Ubuntu 22.04

Installing `libfuse2` may resolve the issue.

```sh
sudo add-apt-repository universe
sudo apt install libfuse2

```

## Questions About Licenses and Terms of Use

### Q. How should I credit VOICEVOX when using the audio in a video?

Please include the credit in the video description or within the video itself.

Including it in the description makes it easier to find via search, which encourages the VOICEVOX development team.

### Q. What terms of use apply when using the morphing feature?

The terms of use for both voices used in morphing will apply. If the terms differ, the narrower (stricter) terms take precedence.

For example, if you morph Voice A (commercial use allowed) with Voice B (commercial use prohibited), the terms prohibiting commercial use will apply.

### Q. How should I include credits when using audio only, such as for phone voice prompts?

Please insert an audio credit at the beginning or end of the audio.

If the character's terms of use provide specific instructions, please follow those first.

### Q. How should I include credits when publishing on music streaming services?

For music-posting platforms without a description field, it is acceptable as long as you are not actively trying to hide the use of VOICEVOX—for example, by listing the credit on a web page or video streaming service.

### Q. How should I include credits when playing audio through a device, such as voice guidance on a speaker?

Please either insert an audio credit at the beginning or end of the audio, or display the credit on or near the device.

If the character's terms of use provide specific instructions, please follow those first.

### Q. I want to use it at a company or school

Audio created with VOICEVOX can be used for both commercial and non-commercial purposes as long as you provide proper credit.

For details, please check the VOICEVOX Terms of Use and the terms of use for each character.

### Q. Is credit required if I use the intermediate audio representation (AudioQuery/FrameAudioQuery) in a speech synthesizer other than VOICEVOX?

Yes, it is required.

### Q. How can I omit the "VOICEVOX:Character Name" credit?

For the "Character Name" portion, the character rights holder may offer a paid license to omit the credit.
In such cases, the character rights holder also serves as the point of contact for a paid license to omit the "VOICEVOX:" portion of the credit.
The licenses for the character rights holder and VOICEVOX are independent of each other, and the character rights holder handles both to simplify the procedure.

For details, please check the terms of use for each character.

## Other

### Q. Do you accept financial support?

We accept support via [pixiv FANBOX](https://hiho.fanbox.cc/). All funds received are used entirely for VOICEVOX.
Along with revenue from the credit-omission licenses mentioned above, these funds go toward VOICEVOX activities such as development, illustrations, music, videos, and merchandise production.

### Q. Where can I download official illustrations and character standing art (tachie)?

Please visit each character's webpage via [Boibo Dormitory](https://voicevox.hiroshiba.jp/dormitory/).

### Q. I have a question about a character

The rights holders for VOICEVOX characters and the software itself are different.
VOICEVOX cannot answer questions regarding the characters.
Please contact the respective character rights holder.

### Q. I want to contribute to VOICEVOX development

Anyone can participate in VOICEVOX development, such as fixing bugs. Please feel free to join us!

* [VOICEVOX Overall Architecture](https://github.com/VOICEVOX/voicevox/blob/main/docs/%E5%85%A8%E4%BD%93%E6%A7%8B%E6%88%90.md)
* [VOICEVOX Editor](https://github.com/VOICEVOX/voicevox)
* [VOICEVOX Engine](https://github.com/VOICEVOX/voicevox_engine)
* [VOICEVOX Core](https://github.com/VOICEVOX/voicevox_core)

### Q. Can you tell me if my usage complies with the Terms of Use?

As a general rule, we do not answer questions regarding whether a specific use complies with the Terms of Use.

Please read the Terms of Use carefully and make your own judgment to the best of your ability.

### Q. Where can I send inquiries?

If you have feedback or feature requests, please post them on X (formerly Twitter) with the hashtag `#VOICEVOX`. It encourages our development!

If the software is not working properly or you find a bug, please post the issue on X with the hashtag `#VOICEVOX` or report it to the official VOICEVOX account ([@voicevox_pj](https://x.com/voicevox_pj)).

For any other questions not listed in the Q&A, please contact the official VOICEVOX account ([@voicevox_pj](https://x.com/voicevox_pj)).