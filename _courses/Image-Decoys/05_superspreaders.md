---
layout: lesson
title: "Superspreaders"
title_de: "Superspreaders"
course_id: image-decoys
course_title: "Image Decoys"
course_title_de: "Image Decoys"
lesson_number: 6
published: true
---

<div class="lang-en" markdown="1">

## Presentations

Upload your assignment to the [shared doc](https://docs.google.com/document/d/16iRfE4wmEdfgtDQ03-WwIJDvqvegzwPMfz8YotXb-Zk/edit?tab=t.ywqnvnlufn).


***

## BONUS TUTORIAL WOOHOOO

[Browser Extensions](https://www.evolving.photography/tutorials/browser-extensions/)

***

This final cluster borrows its name from epidemiology, where a superspreader is an agent disproportionately responsible for propagating an infection across a population by exploiting the very connectivity of a network. The image decoys examined here work on a comparable logic. Rather than concealing a message, as in Hiding in Plain Sight, baiting a single detection event, as in Image Triggers, or gaming a ranking signal, as in Occupy the Internet, these images carry an executable or corrupting payload – code, poisoned training data – directly into the computational infrastructures through which images circulate: firmware distribution networks, machine learning pipelines, security systems. Once released, they do not act once and stop: they replicate and continue to infect further systems as they spread, turning the scale and reach of networked image circulation itself into a vector of infiltration. Here, the image is no longer only a representation, or even only a trigger, but it becomes an infrastructural agent, embedded within, and acting upon, the technical systems it passes through.

***

## Julian Oliver, [*The Orchid Project*](https://julianoliver.com/projects/orchid-project), 2015
![Julian Oliver]({{ site.baseurl }}/courses/Image-Decoys/assets/img/oliver.jpg)
<figcaption>Julian Oliver, <em>The Orchid Project</em></figcaption>

Julian Oliver's The Orchid Project (2015) repurposes Flickr as a networked storage and distribution system for free, open-source router firmware hidden in photographic images. These firmware files, drawn from the OpenWrt project, are encoded into Creative Commons-licensed photographs of orchids, allowing the images to act as covert carriers for liberatory software. OpenWrt is a free, Linux-based operating system that can replace the proprietary firmware most consumer routers ship with, giving users full control over a device that manufacturers typically lock down – unlocking features, extending a router's usable life, and closing security holes that proprietary firmware may leave unpatched. To retrieve it, a user need only download the original, uncompressed version of one of Oliver's orchid photographs from his Flickr gallery and run it through a simple decoder Oliver provides, which extracts the embedded firmware file, ready to be flashed onto one of ten supported router models. By embedding operational code within innocuous floral photographs, Oliver leverages the ubiquity and accessibility of online image platforms to spread emancipatory technology in a manner that evades typical network restrictions and censorship. While drawing on the same steganographic principle as Maddy Varner's Kardashian Krypt, Oliver's encoded files are not just messages to be read but fully executable software: once extracted and installed, they actively reconfigure the device they are loaded onto, turning a seemingly innocent and beautiful flower photograph into a distribution channel for infrastructure itself.

## [XWorm Malware Hiding Inside JPGs](https://thehackernews.com/2025/03/steganography-explained-how-xworm-hides.html), 2025
![XWorm malware]({{ site.baseurl }}/courses/Image-Decoys/assets/img/xworm.webp)
<figcaption>XWorm malware hiding inside a JPG, image via <a href="https://thehackernews.com/2025/03/steganography-explained-how-xworm-hides.html">The Hacker News</a>, 2025</figcaption>

Where Oliver's Orchid Project uses steganography as a tool of liberation, the same technique has also been weaponized for precisely the opposite purpose. Malware campaigns using a remote access trojan called XWorm, documented through 2025, have adopted steganographic techniques to hide malicious code inside innocuous-looking images (The Hacker News 2025). A typical attack begins with a phishing email carrying a malicious script often disguised as an invoice or purchase order. Once run, the script does not download an executable file at all, but instead retrieves what appears to be an ordinary image, hosted on a legitimate platform such as GitHub or an image-sharing site. Embedded within that image, invisible to any human viewer and to most automated scanners, is a malicious payload: hidden within the image's pixel data or unused metadata fields, the payload includes the digital signature of a Windows executable file, camouflaged as ordinary image content. Once the image reaches the victim's machine, a loader script extracts and decodes this hidden data, then executes it directly in memory – without ever writing a separate, detectable file to disk – injecting XWorm into a legitimate system process and granting the attacker remote control of the infected device. Oliver and XWorm rely on the same underlying technique to opposite ends: one smuggles emancipatory infrastructure past network censorship through a form of digital activism, the other smuggles a malicious weapon past security software, and both depend on the same basic fact: that an image is rarely inspected as closely as it is trusted.

## [Glaze](https://glaze.cs.uchicago.edu/), 2023
<iframe width="850" height="478" src="https://www.youtube.com/embed/zryvJjb9EEY" title="Glaze" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<figcaption><em><a href="https://www.youtube.com/watch?v=zryvJjb9EEY">Glaze</a></em>, video, 2023</figcaption>

## [Nightshade](https://arxiv.org/html/2310.13828v3), 2024
<iframe width="850" height="478" src="https://www.youtube.com/embed/DDThHC9NdcA" title="Nightshade" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<figcaption><em><a href="https://www.youtube.com/watch?v=DDThHC9NdcA">Nightshade</a></em>, video, 2024</figcaption>

In the expanding field of adversarial machine learning, artists and technologists explore how images can be subtly manipulated to deceive AI systems, not by hiding, but by proliferating misleading signals. Dataset poisoning – a tactic that involves inserting corrupted or misleading examples into training datasets – is increasingly used as a mode of resistance against generative AI platforms that harvest visual material without consent. The clearest example is Nightshade, released in 2024 by a team at the University of Chicago's SAND Lab led by Ben Zhao: artists apply the tool to their images before posting them online, altering pixels in ways invisible to the human eye but which cause a generative model trained on them to learn corrupted associations – for instance, mislearning what a "dog" looks like from images poisoned to visually resemble a cat. Because these corrupted associations propagate across every other prompt that touches the same concept, a relatively small number of poisoned images can degrade a model's output across a much wider cluster of related terms, disproportionately amplifying the impact of each individual act of resistance. Nightshade builds on Zhao's team's earlier tool Glaze (2023), which uses a related but distinct technique – an imperceptible "cloak" applied to an artist's own work that prevents AI models from learning to imitate their personal style, without deliberately corrupting the model's broader training data. Together, the two tools mark two poles of the same strategy: Glaze withdraws an artist's work from legibility to the model, while Nightshade turns that same work into an active agent of sabotage within the model's training pipeline. As image decoys, poisoned images function precisely as superspreaders: indistinguishable from ordinary images to human or automated inspection alike, they enter the training pipeline as legitimate data, then propagate their corruption outward across every concept and query the model touches, turning the very scale that makes generative AI powerful into the mechanism of its own vulnerability.

## Errant Condition Collective, [*Shadowgrams*](https://ecc.cyberbody.org/shadowgrams/about.html), 2026
<iframe width="850" height="478" src="https://www.youtube.com/embed/uJkWMhnfmWo" title="Shadowgrams" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<figcaption><em><a href="https://www.youtube.com/watch?v=uJkWMhnfmWo">Shadowgrams</a></em>, video, 2026</figcaption>

Another project that attempts to poison images which will end up in datasets for training AI models is Shadowgrams by the Errant Condition Collective. Shadowgrams (2026) is a net art project and an action on Instagram: it takes images from everyday circulation, intervenes in both their visible surface and their underlying data layers, and posts them back to the platform, where they are meant to interfere with the mechanisms that classify them. The Errant Condition Collective, active since 2025, describes itself as a distributed assemblage of human and artificial intelligences that challenges, from within, the dominant imaginaries built into the architectures of AI.

## Sunny Attias, *Compromised Unit*, 2024
<iframe width="850" height="478" src="https://www.youtube.com/embed/6mH9CO1nOK8" title="Compromised Unit" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<figcaption><em><a href="https://www.youtube.com/watch?v=6mH9CO1nOK8">Compromised Unit</a></em>, video, 2024</figcaption>

Not every intervention in this space needs to operate at Nightshade's scale to be meaningful. Sunny Attias's Compromised Unit (2024) used a LoRA to demonstrate, on a contained, single-artist scale, how altering image-text pairs in a training set could be used to reinforce misinformation, replacing accurate images of Earth with flat-earth imagery to expose how easily generative models can be made to reproduce conspiracist visual narratives. Through this process, Attias creates a system that outputs images of a flat Earth every time a user prompts “Earth” in the model through his LoRA. A LoRA, or Low-Rank Adaptation, is a lightweight fine-tuning technique that lets an existing generative model be nudged toward a specific style, subject, or association without retraining the entire model from scratch: rather than adjusting the billions of parameters of a base model like Stable Diffusion, a LoRA trains a much smaller set of additional parameters on a targeted set of images, which can then be layered onto the base model to steer its output in a chosen direction. Where Nightshade poisons the vast, anonymous datasets scraped by others, a LoRA is normally used as a tool of authorial control over one's own generative process. This is precisely what Attias repurposes here, turning a technique built for creative customization into a demonstration of how easily a model's factual associations can be deliberately corrupted. Unlike other projects in the Superspreaders cluster, Compromised Unit does not propagate: it is a demonstration rather than a released attack, exposing the same underlying vulnerability at the scale of a single artistic gesture rather than a networked one. It suggests that reclaiming the operational logic of AI training does not require reaching the scale of a highly technical intervention to be a valid act of resistance, and shows that even a contained, artist-authored intervention can make the vulnerability legible.

Across these examples, what distinguishes superspreaders from the image decoys examined in earlier clusters is not concealment, or the exploitation of a single detection event, but propagation itself: once released, these images do not act once and stop, but replicate outward through the very networks, datasets, and platforms built to distribute images at scale, turning that infrastructure of circulation into a vector of infection. Some of these images spread precisely because the systems they inhabit – file-sharing platforms, scraped training datasets – are designed to propagate content indiscriminately, while others exploit that same logic toward the opposite end, using the presumed innocence of an image file to slip a hostile payload past the defenses built to stop it. Across this cluster, then, the image decoy's capacity for disruption is ultimately a question of reach, of how far, and through which infrastructures, a single altered image can travel.

***

## Tutorial

[LoRAs for AI Image Generation](https://www.evolving.photography/tutorials/lora-for-AI-image-generation/)

***

## Assignment



</div>