# How to Use

## Introduction

This document introduces how to use the text-to-speech software "VOICEVOX".

First, please review the [Terms of Use](https://voicevox.hiroshiba.jp/term).

There is also [a video providing a brief introduction to how to use it](https://youtu.be/4yVpklclxwU), so please take a look if you'd like.

## Installation & Startup

### Windows

When you try to launch it, a dialog saying "Windows protected your PC" may appear. In that case, click "More info", verify that the publisher is "Kazuyuki Hiroshiba", and then select "Run anyway".

<img src="res/image14.png" style="max-height: 16rem" alt="「Windows によって PC が保護されました」というダイアログ" /> → <img src="res/image15.png" style="max-height: 16rem" alt="「詳細情報」をクリックし、「実行」を選んでいる様子。" />

### Mac

On the first launch, a dialog may appear asking whether to open an application downloaded from the internet. In that case, verify that the application name is "VOICEVOX" and select "Open".

#### For Macs with Apple Silicon

If you are prompted to install Rosetta when launching VOICEVOX for the first time, follow the instructions to install it.

<img src="res/macos-big-sur-software-update-rosetta-alert.jpg" style="max-height: 12rem" alt="Rosettaのインストールを確認するダイアログ"/>

## Downloading the Speech Synthesis Engine

If you downloaded the installer version, the speech synthesis engine will be downloaded on first launch.
Here, you can choose whether to download the CPU version or the GPU version.
Once the download completes, you can launch the editor from the "Launch Editor" button in the top right.

If you downloaded the ZIP or tar.gz version, downloading the speech synthesis engine is not required.

### Updating the Speech Synthesis Engine

If you downloaded the installer version, you can update the speech synthesis engine from "Engine Management" under the "Engine" menu.
You can also switch between the CPU version and the GPU version.

The ZIP and tar.gz versions cannot be updated from within the software. Please download the software again from the website to update.

## Starting the Speech Synthesis Engine

First, the speech synthesis engine starts up.
If you have a GPU, you can comfortably use GPU mode, which generates audio much faster.

*GPU mode is not supported on the Mac version, so you cannot use it there.

<img src="res/image4.png" style="max-height: 6rem" alt="音声合成エンジンを起動している様子" />

## Generating & Playing Audio

Click the blank space to the right of the character icon and try entering text.

<img src="res/image19.png" style="max-height: 12rem" alt="キャラクターアイコンの右にある空白" />

Press the `Enter` key to confirm the sentence, and the reading and accent will appear near the bottom of the screen. (The first time may take a few seconds to appear.)

<img src="res/image6.png" style="max-height: 16rem" alt="画面の下の方に読みとアクセントが表示された様子"/>

Press the play button to generate and play the audio.

## Adding & Deleting Text Boxes

Press the + button in the bottom right to add a text box and arrange multiple sentences.

<img src="res/image10.png" style="max-height: 12rem" alt="テキスト欄が増えた様子" />

You can delete a text box using the trash can button that appears when you hover your mouse cursor over it.

## Changing the Character

Click the icon to the left of the text input box to change the character that reads the text aloud.

<img src="res/image7.png" style="max-height: 10rem" alt="左にあるアイコンをクリックしてほかのキャラクターアイコンが表示されている様子"/>

You can change the display order of characters in "Reorder Characters".

## Reordering Text Boxes

You can reorder text boxes by dragging around a text box.

## Changing Word Connections

If a word is split at an unintended place or joined in an unintended way, you can fix it by clicking between characters in the accent section.

For example, if "ディープラーニング" gets split like this,

<img src="res/image9.png" style="max-height: 12rem" alt="「ディープラーニング」が「ディープ」と「ラーニング」に分かれた様子"/>

clicking the gap between the two

<img src="res/image3.png" style="max-height: 8rem" alt="「ディープ」と「ラーニング」の間にマウスカーソルを合わせている様子。マウスカーソルが当たっている部分が青色になります"/>

lets you combine them into a single word like this

<img src="res/image8.png" style="max-height: 7rem" alt="「ディープ」と「ラーニング」が「ディープラーニング」の１語にまとまった様子"/>

Conversely, if you want to separate them, you can click between the characters to split them.

<img src="res/image13.png" style="max-height: 7rem" alt="「ディープ」と「ラーニング」の間にマウスカーソルを合わせている様子。マウスカーソルが当たっている部分が青色になります"/>

## Changing the Accent

If the intonation of the speech is not what you intended, there are two ways to change it. First, we recommend trying to change the accent position.

To change the accent position, move the bar above the reading left or right.
For example, if you want "ディープラーニング" read as "↑ ディープラ ↓ アニング", slide the circle to the "ラ" position.

<img src="res/image8.png" style="max-height: 7.5rem" alt="「ディープラーニング」" /> → <img src="res/image1.png" style="max-height: 8rem" alt="「↑ ディープラ ↓ アニング」" />

## Changing Parameters

In the panel on the right side of the screen, you can change parameters such as speaking speed and intonation for each text box.

<img src="res/image24.png" style="max-height: 12rem" alt="右側にパラメータを調整する欄が表示されています。"/>

* Speed
* Changes the speaking speed. Higher values make it faster.


* Pitch
* Changes the speaking pitch. Higher values make it higher.


* Intonation
* Changes the intonation of the speech. Lower values make it closer to a monotone reading.


* Volume
* Changes the volume of the audio. Higher values make the sound louder.


* Pause length
* Changes the length of silence within a sentence. Higher values make the silence longer.


* Start silence / End silence
* Changes the length of silence at the beginning or end of the audio. Higher values make the silence longer.



## Changing Intonation

When changing the accent alone doesn't work or you want more fine-grained control over intonation, you can directly change the pitch (intonation) of each character.

You can express intonation by moving the vertical bars up and down that appear when you click "Intonation".

<img src="res/image2.png" style="max-height: 8rem" alt="「イントネーション」をクリックして現れる縦線のバー"/>

You can also adjust intonation more finely by making the intonation adjustment area taller vertically.

<img src="res/image18.png" style="max-height: 14rem" alt="イントネーション調整スペースを縦に広くした様子"/>

You can also adjust using the mouse wheel. Holding the `Ctrl` key (or `Command` key on Mac) while using the mouse wheel allows even finer adjustment. Holding the `Alt` key (or `Option` key on Mac) while adjusting intonation or length lets you adjust characters within the same accent phrase at the same time.

Also, if characters like "キ", "ツ", or "ス" are devoiced, their bars appear gray. You can remove devoicing by clicking the character in the intonation section.

<img src="res/image5.png" style="max-height: 10rem" alt="「キツツキデス」の「キ」と「ツ」と「ス」のバーが灰色になっている様子" /> → <img src="res/image12.png" style="max-height: 10rem" alt="「キツツキデス」のすべての文字のバーが青色で表示されている様子。" />

Only the イ-row and ウ-row kana can be devoiced.

## Editing Readings

If a reading differs from what you expect, you can also fix it afterward by clicking the reading in the accent section. Just like in the text box, you can enter hiragana, punctuation, and kanji.

<img src="res/image20.png" style="max-height: 12rem" alt="アクセント欄で読みをクリックした様子。修正したいテキストが表示されたテキストボックスが表示されています。テキストボックスの内容を書き換えることで読みを修正できます。"/>

Because adjustments outside the edited part remain intact, this is also convenient when you want to revise the text while keeping your adjustments.

## Changing Styles

Depending on the character, you can switch between multiple styles (ways of speaking). Just like changing a character, you can select one from the icon to the left of the text box.

<img src="res/image21.png" style="max-height: 12rem" alt="キャラクターのアイコンをクリックすると別のキャラクターアイコンが表示されている様子"/>

The style applied when you select a character can be changed in "Default Style" under Settings.

## Changing Phoneme Lengths

You can change the length of each sound per character. This is helpful when you want to slightly lengthen the end of a word or adjust silence lengths.

Raising or lowering the vertical bar that appears when you click "Length" makes that sound longer or shorter.
The bar on the right corresponds to the vowel, and the bar on the left corresponds to the consonant.

<img src="res/image22.png" style="max-height: 12rem" alt="一つの文字のバーが中央で縦に分かれている様子"/>

## Playing Audio from Mid-Sentence

You can play audio starting from a specific accent phrase by clicking that accent phrase. Clicking it again cancels it.

<img src="res/image23.png" style="max-height: 8rem" alt="アクセント区間をクリックした様子。クリックされたアクセント区間が青色になっています。"/>

## Selecting Multiple Text Boxes

You can select multiple text boxes.
Holding the `Shift` key while clicking selects all text boxes from the last selected text box to the clicked text box.
Holding the `Ctrl` key while clicking lets you select multiple text boxes individually.

## Exporting Audio Files

Clicking "Export Audio" under "File" in the menu exports the audio of all text boxes as WAV files.
When saving files, filenames are saved in the format `[line_number]_[character_name]_[text_beginning].wav`. In Settings, you can also export text files at the same time. You can change the filename format in "Export Filename Pattern" under Settings.

## Importing Text Files

You can import a text file by clicking the Import button. Text can be split by line breaks or half-width commas (`,`). You can also import lines as a specific character by specifying just the character name.

For example, if you import text like this:

```txt
四国めたん,おはようございます,こんにちは
ずんだもん,こんばんは
四国めたん（あまあま）,さようなら

```

<img src="res/image17.png" style="max-height: 10rem" alt="テキストが読み込まれた様子。四国めたん「おはようございます」、四国めたん「こんにちは」、ずんだもん「こんばんは」、四国めたん「さようなら」のように、キャラクターと文章が読み込まれています"/>

it will be imported like this:

If no style name is specified, the default style is applied.

## Exporting Joined Text

You can export all text using the "Export Joined Text" button under "File" in the menu.
Character names are saved along with the text, and it can also be imported using "Import Text File" above.

## Saving & Loading Project Files

Entered text, characters, accent edits, and intonation adjustments can be saved as a project file and loaded again after restarting the software. Project files use the `.vvproj` extension.

## Shortcut Keys

You can view and change shortcut keys in "Key Bindings" under Settings.
(If you are using the Mac version, read `Ctrl` as `Command` and `Alt` as `Option`.)

* Up / Down arrow keys
* Move to the text box above or below


* `Space`
* Play audio


* `Shift` + `Enter`
* Add a text box


* `Shift` + `Delete`
* Delete a text box


* `Ctrl` + `S`
* Save project


* `Ctrl` + `E`
* Export audio


* `Ctrl` + `Z`
* Undo


* `Ctrl` + `Y`
* Redo


* `Esc`
* Unfocus cursor from text box


* `1`
* Show accent section


* `2`
* Show intonation section


* `3`
* Show length section


* Mouse wheel over a slider
* Changes the slider value (slider →<img src="res/image16.png" style="max-height: 1rem" alt="スライダー、緑色の棒"/>)
* Holding `Ctrl` while using the mouse wheel allows even finer adjustment
* Holding `Alt` while adjusting intonation or length lets you adjust characters within the same accent phrase at the same time


* `Ctrl` + `G`
* Reset all intonation


* `R`
* Reset selected intonation


* `Ctrl` + Number
* Select the Nth character



## Customizing the Toolbar

You can change the types and arrangement of buttons on the toolbar at the top of the screen by dragging buttons.

<img src="res/toolbar-customize.png" style="max-height: 18rem" alt="ツールバーカスタマイズ画面"/>

## Reordering & Auditioning Characters

You can change the display order of characters in "Reorder Characters" under Settings.
You can also audition sample voices for each character.

## Default Style

You can change each character's default style in "Default Style" under Settings.

## Reading & Accent Dictionary

Difficult or new words may not get the right reading, so you can register their readings using the dictionary feature.
The dictionary feature is available in "Reading & Accent Dictionary" under Settings.

When you open the Reading & Accent Dictionary screen, a list of registered words appears on the left.
You can register a new word with the "Add" button.

<img src="res/dict01.png" style="max-height: 17rem" alt="読み方＆アクセント辞書の単語リスト画面"/>

Enter the text you want to register in "Word", and enter its reading in hiragana or katakana in "Reading".
You can register a natural accent in "Accent Adjustment".
If a registered word is not taking effect, try increasing "Word Priority".

<img src="res/dict02.png" style="max-height: 17rem" alt="単語と読みとアクセントの登録画面"/>

## Song Feature

In VOICEVOX, singing voice synthesis is provided as a prototype version.
We offer two technically different singing synthesis methods.

<img src="res/song1.png" style="max-height: 17rem" alt="ソング機能を使って歌声合成やピアノロールでの編集ができる画面が写っています"/>

* Humming: Can sing with a voice closer to the character's speaking voice
* Song: Can sing with a voice that sounds more like singing

The song feature is actively under development. We welcome your feedback.

### Adding Notes

You can add a note at that pitch by clicking on the piano roll.
You can also add a note while specifying its length by dragging.
You can deselect notes with the `Esc` key.

### Entering Lyrics

You can enter lyrics by double-clicking a note. Entering multiple characters lets you batch-enter them across notes.

<img src="res/song2.png" style="max-height: 8rem" alt="ノートに複数の文字を入力することで、後ろのノートに歌詞が送られる様子が写っています"/>

### Range Adjustment

Larger values in "Range Adjustment" make it easier to sing in higher registers, while smaller values make it easier to sing in lower registers.
By default, a range suited to the character is set.

The approximate relationship between "Range Adjustment" values and the center key is as follows:

| Range Adjustment Value | Center Key |
| --- | --- |
| 0 | G4（ソ4） |
| -7 | C4（ド4） |
| -12 | G3（ソ3） |
| -19 | C3（ド3） |
| -24 | G2（ソ2） |

### Voice Volume Adjustment

With default settings, some characters' voices may sound slightly husky/breathy.
In such cases, setting "Voice Volume Adjustment" to `5` or `10` can make the vocalization stronger.

This value is planned to be set automatically in the future.

### Pitch Editing

You can finely control the pitch of the singing by switching to Pitch Edit mode from the toolbar.

### Import

You can import project files in various formats.

### Multi-Track

You can display the track list by clicking the hamburger menu ☰ in the top-left corner of the screen. By adding tracks with the + button in the track list, you can edit and play back multiple tracks.

### Song Feature FAQ

Q. It turns red and no voice plays

A. This indicates some kind of error state. In the current version, only one Japanese character can be entered per note. Overlapping notes will also cause an error.

Q. It doesn't produce the pitch I expect

A. The vocal range may be off. Try adjusting it in "Range Adjustment".

## Options

You can change various settings in "Options" under Settings.

### "Engine" Section

You can change the engine startup mode.

A GPU is required to use GPU mode.
Linux only supports Nvidia GPUs.

#### Audio Sampling Rate

Changes the audio sampling rate for playback and saving.

Increasing the sampling rate does not improve audio quality.

### "Operation" Section

#### Preset Feature

Enables the preset feature, which lets you register parameters like speaking speed and intonation together. Configured presets remain even after closing the software.

When re-registering a preset, you can also bulk-update the parameters of text boxes assigned to that preset.

One default preset is provided for each style.

#### Apply Default Preset on Style Change

When the preset feature is turned on, changing a style will automatically apply its default preset.

#### Inherit Parameters

When adding a text box, parameters such as speaking speed and intonation will be inherited.

#### Follow Playback Position

Automatically scrolls to follow so that the word currently playing stays within view.

#### Auto-Split Text

Changes behavior for whether pasted text is split at periods or line breaks.

#### Memo Feature

Allows you to write memos inside text by enclosing them in `[]`. Both half-width `[]` and full-width `［］` are supported.

#### Ruby Feature

Allows you to change how text is read by writing `{ルビ対象|よみかた}`. Both half-width `{|}` and full-width `｛｜｝` are supported. Useful when you want to change the reading without changing the exported text.

### "Saving" Section

#### Lock Export Destination

Fixes the folder where audio files are exported so you can keep exporting to the same folder without choosing it every time.

#### Export Filename Pattern

Lets you customize filenames when exporting audio, text files, and so on.

#### Prevent Overwrite

Saves with sequential numbers if a file with the same name already exists.

#### Character Encoding

Lets you select the character encoding for reading and writing.

#### Export .txt File

Saves the text content alongside it.

#### Export .lab File

Saves a label file containing phoneme information and timing data for the audio, which is useful for lip-syncing and similar tasks.

### "Appearance" Section

#### Theme

Lets you switch between the default light theme and a darker dark theme.

#### Font

Lets you change the font used by the software.

#### Show Line Numbers

Displays line numbers to the left of text boxes.

#### Show Add Text Button

Lets you hide the add-text button. You can still add text boxes using the shortcut key `Shift` + `Enter`.

### "Advanced Settings" Section

#### Streaming Playback

On supported engines, enables the streaming talk feature that plays audio while generating it at the same time.
You can choose from the following options:

* "Low Latency": Plays audio with the lowest latency, though audio may cut out depending on PC performance.
* "Balanced": Slightly higher latency than Low Latency mode, but audio is less prone to cutting out.
* "Stable": Disables this feature. Latency increases with longer audio, but audio will not cut out.

If your PC performance is not high, "Stable" is recommended; if performance is high, "Balanced" or "Low Latency" is recommended.

#### Multi-Engine Feature

Allows you to use VOICEVOX API-compatible engines inside VOICEVOX.

After turning on the multi-engine feature, go to "Multi-Engine Management" under "Engine" in the menu and do one of the following to use it:

* Install a VVPP file for a VOICEVOX API-compatible engine
* Specify the path to an engine inside another VOICEVOX-based software

#### Convert Audio to Stereo

Converts audio from mono to stereo for playback and saving.

#### Playback Device

Lets you change the device used to play audio.

### "Experimental Features" Section

Lets you use convenient features currently in development.

#### Auto-Adjust Interrogative Sentences

Automatically raises the pitch at the end of interrogative sentences to generate speech that sounds more like a question.

#### Morphing Feature

Allows you to synthesize morphed audio by blending compatible voices.

This is achieved through post-processing that mechanically analyzes and resynthesizes two generated voices after generating them once.

### "Data Collection" Section

#### Allow Software Usage Data Collection

Sends data such as usage rates of each UI element to help improve VOICEVOX.

Please rest assured that entered text data and audio data are not collected.

## Miscellaneous

You can pin the window to stay on top using the pin button in the top right.

## Help

You can check items such as the Terms of Use.

## Uninstalling

### Windows

If you installed using the installer version, run `Uninstall VOICEVOX.exe` inside the installation folder.

If you extracted a ZIP file, delete the downloaded ZIP file and the extracted folder to complete uninstallation.

### Mac

If you installed using the installer version, drag and drop VOICEVOX from the "Applications" folder to the "Trash".

If you extracted a ZIP file, delete the downloaded ZIP file and the extracted folder to complete uninstallation.

If you want to remove an engine added via the multi-engine feature, click "Go" in the Finder menu bar, click "Go to Folder...", enter `~/Library/Application Support/voicevox` in the dialog that appears, press `Enter`, and delete the `vvpp-engines` folder.

## FAQ

Please refer to the [Q&A](https://voicevox.hiroshiba.jp/qa).

## Feedback, Requests & Bug Reports

For feedback and feature requests, please post on X (formerly Twitter) with the hashtag `#VOICEVOX`. It encourages development.

If something isn't working properly or you find a bug, please post about the issue on X with the hashtag `#VOICEVOX`, or report it to the official VOICEVOX account ([@voicevox_pj](https://x.com/voicevox_pj)).

For any other questions not listed in the Q&A, please contact the official VOICEVOX account ([@voicevox_pj](https://x.com/voicevox_pj)).