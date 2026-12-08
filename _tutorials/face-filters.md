---
title: "Face Filters"
title_de: "Face Filters"
description: "Make a face filter that tracks your face and adds masks, accessories and backgrounds, using Effect House (TikTok) and Lens Studio (Snapchat)."
description_de: ""
order: 8
published: true
---

<div class="lang-en" markdown="1">

## Overview

In this tutorial you will make a face filter: an effect that finds a face in the camera image, follows it as it moves and changes how it looks. A filter can paint a texture onto the skin, attach glasses or a hat, move your eyes and mouth to other places, or put your face on a 3D object or into a different picture.

Face filters rely on face tracking. The software detects a face in every frame of the camera feed, finds landmarks such as the eyes, nose and mouth, and fits a 3D model of a head to them. Everything you add to the filter is attached to that tracked head. Because the tracking is built in, you can make a working filter with a few images and a handful of objects, and no code.

The two tools in this tutorial do the same job on different platforms. Follow the one that fits your phone and accounts, or try both and compare.

| | Effect House | Lens Studio |
|---|---|---|
| Runs in | TikTok | Snapchat |
| You need | A TikTok account on your phone | A Snapchat account on your phone |
| Code | None needed for this tutorial | None needed for this tutorial |
| Sharing | Submit as an effect, reviewed by TikTok | Publish as a Lens, reviewed by Snap |
| Cost | Free | Free |

By the end you will be able to:

- explain how a face filter is attached to a tracked face
- make a filter from your own 2D images, as a mask, an accessory or a face cutout
- test the result live on your phone
- compare how the two platforms organise the same idea

## Software & Tools

- [Effect House](https://effecthouse.tiktok.com/) (macOS, Windows): TikTok's free tool for making TikTok effects. You need a TikTok account to log in.
- [TikTok](https://www.tiktok.com/) (iOS, Android): the app where you test your effect.
- [Lens Studio](https://ar.snap.com/download) (macOS, Windows): Snap's free tool for making Snapchat Lenses.
- [Snapchat](https://www.snapchat.com/) (iOS, Android): the app where you test your Lens.
- [Adobe Express: Remove background](https://express.adobe.com/tools/remove-background): a free web tool for cutting an object out of a photo and saving it with a transparent background. Photoshop or any image editor with transparency does the same job.


Note: Snap Camera, the desktop app that ran Lenses on webcams, has been discontinued. Lenses now run in Snapchat only.

## Before you start

- **Prepare your images as transparent PNGs.** Most face filters use cut-out images: glasses, a hat, ears, a mask. Isolate the object, remove the background and save it as a PNG with transparency. A JPG has no transparency and always shows as a rectangle.
- **Keep your files small.** Both platforms limit the size of a published effect, and large images slow the filter down on phones. Resize your images and compress the files before importing them. For face textures in Effect House, use images of 1024 × 1024 pixels or less and under 1 MB each.
- **Start from a photo of a face.** A flat, front-facing photo of a face, or of a face-shaped object, is the easiest thing to build a mask from. The tools show a preview video of a person, so you can see right away how your image sits on a face.
- **Work with faces responsibly.** A filter changes how a face looks, so think about whose face it is and what the change says. Do not make filters that mock people for their appearance, culture or identity. If you use a photo of a real person, make sure you have the right to use it. Both platforms review filters before they become public and have rules for what is allowed.

## Face filters in Effect House -> TikTok

Effect House is TikTok's free tool for making effects. You need a TikTok account on your phone.

### Install and set up

1. Go to [effecthouse.tiktok.com](https://effecthouse.tiktok.com/), then click `Download` at the top of the page. Install the app.
2. Open Effect House. It asks you to log in with your TikTok account and shows a QR code.
3. On your phone, open TikTok, go to `Profile`, tap `Add friends` and tap the scanner icon. Scan the code and tap `Confirm`. You can also click `Log in with other methods`.
4. Create a new project.

The Effect House window has a Title Bar at the top and six panels: Hierarchy, Assets, Scene, Visual Scripting, Preview and Inspector. The Hierarchy panel lists everything in your effect, the Assets panel holds your files, the Inspector panel shows the settings of whatever you select, and the Preview panel shows the effect on a sample video or on your webcam.

<!-- IMAGE: Effect House window with the Title Bar and the six panels -->
![Effect House Setup]({{ site.baseurl }}/tutorials/assets/AR_EffectHouseSetup.png)

### Create the effect

You will build the filter in five small steps. Each step adds one kind of face effect, and you can keep them all in the same project, switch them on and off and combine them.

#### 1. A simple 2D face mask

1. Drag a PNG or JPG file into the Assets panel.
2. Click `+ Add object` and select `Screen Image`.
3. Select `Screen Image` in the Hierarchy panel. In the Inspector panel, click `Texture` and select your file from the menu.
4. Click `+ Add object` and select `AR Tracking` > `Head Tracker`.
5. In the Hierarchy panel, drag `Screen Image` onto `Head Tracker` so that it is nested inside it. The image now follows the movement of the head.

<!-- CHECK: in recent versions of Effect House, Head Tracker may add a child object called Head (an occluder). Decide whether to tell students to delete it -->
<!-- IMAGE: Hierarchy panel with Screen Image nested under Head Tracker, and the Preview panel showing the image on a face -->
![Effect House Head Tracker]({{ site.baseurl }}/tutorials/assets/FF_EffectHouseHeadTrackerScreenImage.png)

Look at the Preview panel. The image moves with the head like a sticker attached to it. This is the simplest kind of face filter: a flat image placed in front of the face.

#### 2. Test on your phone

Test early, because the preview on your computer and the result on your phone can differ.

1. Click `Preview in TikTok` at the top right of the window to generate a QR code.
2. On your phone, open TikTok and go to `Profile`. Tap the menu icon at the top right, tap `My QR code`, then tap the scan icon at the top left and scan the code.
3. Your effect opens in the TikTok camera. Move your head and check how the image follows.

<!-- CHECK: the scan icon position in the TikTok app (top left in the sketch, top right in the AR tutorial) -->
<!-- IMAGE: Effect House title bar with the preview QR code -->
![Effect House Head Tracker]({{ site.baseurl }}/tutorials/assets/FF_EffectHousePreview.jpg)

#### 3. Face Mask

A `Face Mask` is different from a flat image. It wraps a 2D texture around the surface of the face, as if the image were painted on the skin, and it bends with every facial movement. It is the right tool for face paint, makeup and full-face masks.

1. Click `+ Add object` and select `Face Effects` > `Face Mask`.
2. Select `Face Mask` in the Hierarchy panel and add your own image to its texture in the Inspector panel.
3. Experiment with `Opacity` and `Blend Mode`. `Opacity` sets how transparent the texture is. `Blend Mode` decides how the texture mixes with the skin underneath, and each mode gives a different look.

<!-- CHECK: exact name of the texture field of the Face Mask component (Texture, Face Mask Texture) -->
<!-- IMAGE: Face Mask with a custom texture in the Preview panel, and the Inspector panel with Opacity and Blend Mode -->
![Effect House Face Mask]({{ site.baseurl }}/tutorials/assets/FF_EffectHouseFaceMask.png)

A face mask texture is a flat picture laid over a standard face layout. Use the texture provided by Effect House as a guide to see where the eyes, nose and mouth sit, and paint your design on top of it.

<!-- CHECK: whether Effect House provides a downloadable face mask UV template, and where -->
// a face mask UV template can be downloaded here: https://effecthouse.tiktok.com/learn/guides/workspace/objects/face-effects/face-mask


#### 4. Face Inset

A `Face Inset` cuts a part of your face out of the camera image and places it somewhere else. You can move your mouth to your forehead, multiply your eyes or turn your eyebrows into a moustache.

1. Click `+ Add object` and select `Face Effects` > `Face Inset`.
2. In the Inspector panel, choose which part of the face to cut out: mouth, nose, left or right eye, left or right eyebrow, or the whole face.
3. Change its position, rotation and scale to place the cutout where you want it.
4. To add more cutouts, duplicate the object or add another `Face Inset` and choose a different face part.

<!-- IMAGE: Face Inset moving the mouth to another place on the face -->
![Effect House Face Inset]({{ site.baseurl }}/tutorials/assets/FF_EffectHouseFaceInset.png)

#### 5. Facial expressions and a background

Effect House also has ready-made generative effects that react to the face.

1. Click `+ Add object` and select `Generative Effects` > `Facial Expressions`. Try some of the presets.
2. Combine them with your own textures, masks and insets from the previous steps.

<!-- CHECK: exact menu path and preset names of Facial Expressions in the current Effect House version -->
<!-- IMAGE: Facial Expressions presets in the Hierarchy panel and the Preview panel -->
![Effect House Portrait Segmentation]({{ site.baseurl }}/tutorials/assets/FF_EffectHouseAI.png)

To change the background, click `+ Add object` and select `Segmentation` > `Portrait Segmentation`. Portrait Segmentation separates the person from the rest of the picture, and adds a `Portrait` image for the person and a `Background` image behind it. Change the texture of the `Background` image to your own picture, and the person appears in front of it.

<!-- CHECK: how to assign your own image to the Background object after adding Portrait Segmentation (field name in the Inspector panel) -->
<!-- IMAGE: Portrait Segmentation with a custom background -->
![Effect House Portrait Segmentation]({{ site.baseurl }}/tutorials/assets/FF_EffectHouseSegmentation.png)

Segmentation is demanding for phones. Combining it with many other effects can lower the frame rate, and effects that run too slowly can be rejected when you submit them. If your effect stutters, remove some objects.

### Test the effect

Preview the effect on your phone again, as in step 2 above. Check that:

- the filter follows your face when you turn and tilt your head
- it still works when you move closer to or further from the camera
- the textures look sharp and the edges of cut-out images are clean

The Preview panel in Effect House can test your effect with sample videos or your webcam. Use the phone for the final check.

### Publish your effect (optional)

When you are happy with your effect, click `Submit` in the toolbar and complete the publishing flow. TikTok reviews effects before they become public. You do not need to publish to finish this tutorial, since previewing on your phone is enough. See the Effect House guide to [submitting your effect](https://effecthouse.tiktok.com/learn/guides/publishing/submit-your-effect).

## Face filters in Lens Studio -> Snapchat

Lens Studio is Snap's free tool for making Lenses. You need a Snapchat account on your phone.

### Install and set up

1. Go to [ar.snap.com/download](https://ar.snap.com/download) and download Lens Studio.
2. Make sure you have Snapchat on your phone. If you don't, download the app and sign up for an account.
3. Open Lens Studio. Close the Home page window to reveal the EMpty Project window.
4. At the top right, sign in with your Snapchat account. This links Lens Studio to your phone, so that you can send a Lens to it while you are working, before publishing.

Templates are made to be opened and taken apart. Use them to get familiar with how a Lens is built and turn them into your own projects.

#### The Lens Studio interface

Open a new project. By default, the interface is divided into six panels: Scene Hierarchy, Asset Browser, Scene, Logger, Inspector and Preview.

- The **Asset Browser** panel holds your raw materials, your ingredients: images, video files, audio files, scripts and 3D models.
- The **Scene Hierarchy** panel holds the objects that make up your Lens. Your assets are added to objects, like ingredients that are combined into a meal.
- The **Inspector** panel shows the settings of whatever you select in the other two.
- The **Scene** panel shows your Lens in 3D or 2D, and you can switch between the two modes.
- The **Preview** panel shows a live preview of your Lens. You can switch between sample images and videos and your live webcam, and between phone views and a horizontal view.

<!-- IMAGE: Lens Studio default project window with the six panels -->
![Lens Studio]({{ site.baseurl }}/tutorials/assets/AR_LensStudioSetup.png)

To move around the 3D scene, scroll to zoom and hold the right mouse button while moving the mouse to rotate the camera. You can also pick a tool above the Scene panel: Pan, Select (`Q`), Move (`W`), Rotate (`E`), Scale (`R`), Frame (`T`) or the Unified tool (`Y`).

<!-- CHECK: tool names and shortcuts against the current toolbar -->

### Create the effect

You will make a filter in three ways: by taking apart a template, by adding your own 2D image to a face, and by building a face on a 3D object.

#### 1. Explore a template

1. Click the Asset Library button on the top left of the project, search for the 2D Head Art template, click Import and close the Asset Library window.
2. In the Scene Hierarchy panel, expand the objects. Each accessory, such as ears, headbands or sunglasses, is attached to a specific part of the face.
3. Switch the accessories on and off with the checkbox next to their names, and look at the effect in the Preview panel. Expand them to choose other ears, headbands, sunglasses and so on.
4. In the Asset Browser panel, look at the 2D files the template uses.

<!-- CHECK: current name of the 2D template (2D Objects, 2D Head Art) and of the example folder you tell students to delete later -->
<!-- IMAGE: 2D template open, with accessories toggled in the Scene Hierarchy panel -->
![Lens Studio 2D Template]({{ site.baseurl }}/tutorials/assets/FF_LensStudioTemplate.png)

#### 2. Add your own 2D image

1. Find an image of a hat, sunglasses, a face or any other object. Isolate it in Photoshop or with [Adobe Express](https://express.adobe.com/tools/remove-background) and save it as a transparent PNG. Make the file as small as possible.
2. Drag the image into the Asset Browser panel.
3. To avoid confusion, remove the template's resource folder from the Asset Browser panel and the example folder from the Scene Hierarchy panel.
4. In the Scene Hierarchy panel, click the big `+` button next to the Search field and select `Face` > `Face Image`.
5. Select `Face Image`. In the Inspector panel, change `Texture` to your file.
6. The `Face Image` is automatically nested under `Head Binding`. In the Inspector panel, choose which part of the face the image is attached to, for example `Face Mesh Center` or `Mouth`.
9. In the Scene panel, select your image and resize it, move it or rotate it until it fits.

<!-- IMAGE: Face Image nested under Head Binding, with the image positioned on the face in the Scene panel -->
![Lens Studio Face Image]({{ site.baseurl }}/tutorials/assets/FF_LensStudioFaceImage.png)

#### 3. Build a face on a 3D object

This part does not use a template. You will attach a 3D object to the head and place your own face parts on it.

1. In the Scene Hierarchy panel, click `+` and select `Head Binding`.
2. Under `Head Binding`, select `Face Occluder` and delete it. The Face Occluder is an invisible head shape that hides parts of 3D objects behind the head. You do not need it here.
3. Click `+` and add a `Box`. Drag it onto `Head Binding` so that it is nested inside it.
4. Position the box in front of the face, and in the `Head Binding` settings change the attachment to `Head Center`.
5. To change the look of the box, download a material from the Asset Library and apply it to the box in the Inspector panel.

<!-- IMAGE: Box attached to the head with a Face Inset mouth and two eyes -->
![Lens Studio Face on 3D Box]({{ site.baseurl }}/tutorials/assets/FF_LensStudioFaceBox.png)

To use your own 3D model in place of the box, import a `.gltf`, `.glb` or `.fbx` file and drag it into the Scene Hierarchy panel under `Head Binding`. Use a 3D model that you made, scanned with a photogrammetry phone app, or downloaded. Drag the prefab into the Scene Hierarchy panel and make sure you have a Light in the hierarchy illuminating the scene.


![Lens Studio Scene Config]({{ site.baseurl }}/tutorials/assets/FF_LensStudio3Dmodel.png)

### Test the effect

1. Click `Preview Lens` at the top right of Lens Studio, or `Send Lens to Device` if you see that button.
2. Open Snapchat on your phone. Lens Studio sends the Lens to the Snapchat account you are signed in with, so use the same account on your phone.
3. Open the Lens on your phone and check how it follows your face.

If the Lens does not appear on your phone, check that Lens Studio and your phone use the same Snapchat account (see Snap's [Pairing to Snapchat](https://developers.snap.com/lens-studio/lens-studio-workflow/pairing-to-snapchat) guide).

<!-- CHECK: label of the preview button in your version of Lens Studio (Preview Lens, Send Lens to Device, Send to Snapchat) -->
<!-- IMAGE: Phone screenshot of the finished Lens -->
![Lens Studio Test on Phone]({{ site.baseurl }}/tutorials/assets/FF_LensStudioTest.png)

The Preview panel in Lens Studio shows your Lens on sample videos or your webcam. Use the phone for the final check. Note that the lens preview will only be available on a SnapChat session logged in with your account.

### Publish your Lens (optional)

You do not need to publish to finish this tutorial, since previewing on your phone is enough. When you are happy with your Lens, you can submit it to Snap for review:

1. Check the size of your Lens by clicking the size count in the top left corner. A published Lens has a size limit, so keep your files light.
2. Open `Project Info`, edit the name of your Lens and specify whether it is made for the front camera, the rear camera or both.
3. Click `Publish Lens` and edit all the information. Click `Submit` and select a community Lens. Add tags and triggers if needed, and add a preview image of your Lens.
4. Snapchat reviews the Lens, which takes a few minutes or longer. When it is approved, you receive an email from Snapchat with a link to your Lens.

<!-- CHECK: size limit. Your slide says 4 MB. Snap's current documentation says the limit for a submitted Lens is 8 MB, with 2 MB or less recommended for quicker downloads. Confirm which number to print -->
<!-- CHECK: wording of the publishing steps (Project Info vs Project Settings, Submit, community Lens) and the review time -->

See Snap's guide to [submitting your Lens](https://developers.snap.com/lens-studio/publishing/submitting/submitting-your-lens).

## Troubleshooting

- **The filter does not follow my face.** In Effect House, check that the image is nested inside the `Head Tracker` in the Hierarchy panel. In Lens Studio, check that it is nested inside the `Head Binding`. In both, make sure your face is well lit and fully visible.
- **My image shows as a rectangle with a background.** The image is not transparent. Save it as a PNG with a transparent background.
- **The texture looks blurry or the filter runs slowly.** Check the size of your images. Use sharp images at a sensible size and compress them. Remove objects you do not need.
- **The face mask does not line up with my face.** A `Face Mask` or `Face Image` is placed according to a standard face. Use the template or the guide texture to check where the eyes, nose and mouth should be, and adjust the position.
- **The effect does not appear on the phone.** In Effect House, check that you scanned the preview QR code with the TikTok app. In Lens Studio, check that your phone uses the same Snapchat account. In both, check that the app has permission to use the camera.
- **My 3D object shows through my head.** In Lens Studio, a `Face Occluder` hides the parts of a 3D object that are behind the head. If you deleted it, parts of your object that should be hidden may show.

## Exercise: make a face filter

Pick a template in Effect House or Lens Studio. Follow its tutorial and create a short experiment with it: change the textures, add your own images and combine at least two of the face effects from this tutorial. If you have time, build the same idea in the other app and compare: how long did it take, how does the face tracking behave, and who can see the result?

Think about what changes when a face can be edited live: who decides how a face should look, and what the filter assumes about the face it finds.

## Resources

- [Effect House: Learn](https://effecthouse.tiktok.com/learn/)
- [Effect House: Face Mask](https://effecthouse.tiktok.com/learn/guides/workspace/components/face-effects/face-mask)
- [Effect House: Face Inset](https://effecthouse.tiktok.com/learn/guides/workspace/objects/face-effects/face-inset)
- [Effect House: Portrait Segmentation](https://effecthouse.tiktok.com/learn/guides/technical-guides/objects/segmentation/portrait-segmentation)
- [Lens Studio: Face Effects Overview](https://developers.snap.com/lens-studio/features/ar-tracking/face/face-effects-overview)
- [Lens Studio: Face Image](https://developers.snap.com/lens-studio/features/ar-tracking/face/face-image)
- [Lens Studio: Head Attached 3D Objects](https://developers.snap.com/lens-studio/features/ar-tracking/face/head-attached-3d-objects)
- [Lens Studio: Face Inset](https://developers.snap.com/lens-studio/features/ar-tracking/face/face-inset)
- [Sparkle](https://huntrezz.com/sparkle/): a digital preservation project of the Meta Spark AR tool by Huntrezz Janos

</div>

<div class="lang-de" markdown="1">

<!-- TODO: German version, to be translated once the English text is final -->

</div>