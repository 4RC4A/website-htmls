# Engineering portfolio embeds

Interactive engineering diagrams for Google Sites. The piano panels connect carriage travel, fingertip geometry, actuator sizing and the control circuit. The FULLBrella panel follows one umbrella rib through its opening cycle.

## Run the latest version

Download the project, extract it and open [Portfolio-Embeds-V20.html](Portfolio-Embeds-V20.html) in a browser. Select a panel and choose **Desktop** or **Phone**. The five current panels also run independently from the [embeds folder](embeds).

| Panel | What to try |
| --- | --- |
| [01 · Motion control](embeds/01-Motion-Control.html) | Select a hand, then step through Lift, Travel, Prepare and Play. The dashed outlines show the four servos under their attachment blocks. |
| [02 · Finger actuation](embeds/02-Finger-Actuation.html) | Compare IDLE, READY and PRESS. Zoom in to inspect the bracket and fasteners. |
| [03 · Servo selection](embeds/03-Servo-Selection.html) | Follow the moment arm from the shaft to the pad and compare static torque with the servo rating. |
| [04 · Breadboard design](embeds/04-Breadboard-Design.html) | Select Direction and then Schematic to compare D2 pulses with D3. On phones, use Math for the calculations. |
| [05 · FULLBrella](embeds/05-FULLBrella-How-It-Works.html) | Play the opening cycle or drag the slider to inspect the linkage. |

To use one panel in Google Sites, choose **Copy HTML** in the picker, then **Insert → Embed → Embed code** in the site editor. Paste one panel at a time. The embeds use HTML, CSS, JavaScript, inline SVG and MathML. They require no application server.

## FULLBrella animations

A short clip connects the upper canopy to each rib. The cap sits closer to the main canopy and folds with the frame. Each GIF loops in 11 seconds.

[Combined header](headers/FULLBrella-combined-web-V19.gif) · [3D view](headers/FULLBrella-3d-web-V19.gif) · [Single spoke](headers/FULLBrella-side-web-V19.gif) · [Stacked cover](headers/FULLBrella-shared-cover-V19.gif)

## Engineering scope

The servo comparison uses an assumed 1.00 N key reaction and a 60 mm upper bound on the moment arm. The resulting 60 N·mm covers static key reaction only. Torque at playing speed also depends on inertia, friction and supply conditions.

The electrical diagrams illustrate the first carriage. The sensor rows show connections without prescribing hole locations. The controls simulate the mechanism and have no connection to physical hardware.

## Archive

- [Layouts](archive/layouts) contains early page studies and the star export utility.
- [Early embeds](archive/early), [piano studies](archive/piano) and [motion revisions](archive/motion) show how the site developed through V10.
- [Combined releases](archive/releases) contains V11 through V15, V18 and V19. V14.1 simplifies FULLBrella, V14.2 updates key travel, V14.3 adds the optical inputs and V14.4 explains the torque calculation. V15 updates the servo housings and attachment blocks.
- [Individual components](archive/components) contains historical embed code exported as HTML. Some components appear in multiple versions.

These commits group existing revisions by design change. Older examples may use superseded assumptions. The public archive uses placeholders for portfolio media and drawing URLs. The [Lexend font license](fonts/Lexend-OFL.txt) accompanies the embedded typeface.

## Check the files

With Node.js 18 or later, run `node verify.cjs` from this folder. It checks the inline JavaScript syntax, matches each current embed to the picker and checks the hand geometry. No dependency installation is needed.

