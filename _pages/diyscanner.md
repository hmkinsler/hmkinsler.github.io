---
permalink: /diyscanner/
layout: single
author_profile: true
title: "DIY Book Scanner"
classes: wide

header:
  overlay_color: "#240229"
  banner_video:
    webm: /assets/media/diybookscanner_header.webm
    mp4: /assets/media/diybookscanner_header.mp4
    poster: /assets/media/diybookscanner_header_poster.jpg
    position: "85% 10%"
---

  As part of my archival research and work with the [Fourth Ward Oral History Project](https://www.fourthwardhistory.org), I have been working on developing our process for obtaining, processing, and digitizing historical records relating to the urban renewal process in Raleigh. Using open-source designs, I built my own version of [*The Archivist*](https://diybookscanner.org/archivist/), a scanner design developed by Daniel Reetz and documented as part of the [DIY Book Scanning online community](https://www.diybookscanner.org/en/index.html).

{% include photo.html src="/assets/images/book-scanner-1-web.jpg" alt="Haley kneeling on the floor of a workshop, assembling a tall black book scanner." ratio="16 / 9" position="50% 40%" caption="Testing the scanner after its initial construction. December 2024." %}

## Why Build a Scanner?

When our team gathered its first set of city records, we used a flatbed scanner, and many of those early scans were partial or unorganized. The records we need include large format maps, multilayered reports entangled with post-it notes and city memos, and large bound books that couldn't be taken apart without risking their structural integrity, and due to storage constraints faced by the City of Raleigh, I would potentially be limited to a few days to digitize them for our research project. Flatbed and feeder scanners were not up to the job, and commercial overhead scanners raised questions of cost, quality, and accessibility. Drawing on scholarship in critical making, I thus endeavored to use existing open-source hardware and software to build my own scanning solution as a practice in exploratory design and investigation into the politics of archival technologies.

## Scanning Software

  This project is ongoing and is one of the central focuses of my current research and work, as I am currently developing my own software to be used with the scanner to digitize city records. You can see the present stage of the software development process via the project's [GitHub repository](https://github.com/hmkinsler/diyscanner).

The software is written in Python and is still in active development. It is designed to:

- Control camera settings, including ISO, aperture, and shutter speed
- Detect the edges of book pages automatically for cropping
- Adjust brightness, rotation, and contrast after capture
- Combine images into a PDF ready for text recognition

I keep the code public, even while it is incomplete, to make the process of learning software development and Python as a humanities scholar more visible.

{% include video.html webm="/assets/media/book_scanner_software_vid.webm" mp4="/assets/media/book_scanner_software_vid.mp4" poster="/assets/media/book_scanner_software_vid_poster.jpg" label="Silent video of the book scanner being set up on a table, then its software running on a large wall screen." caption="Working on the DIY Book Scanner's construction and writing code for triggering the scanner's cameras using a Raspberry Pi 5."%}

## Building the Scanner

  I built the scanner initially as part of my coursework in CRD 702: Rhetoric and Digital Media in the first year of my PhD program. During the course, I documented several aspects of the building and development process, which you can see compiled [here](https://www.fourthwardhistory.org/crd702).

{% include photo.html src="/assets/images/book_scanner_1.webp" alt="Hands in fingerless gloves work on a black electronic part over a green cutting mat, beside a precision screwdriver set and pliers." ratio="16 / 9" caption="Working on a foot pedal prototype to be used with the DIY Book Scanner."%}

## Acknowledgments

  This project has been a massive undertaking, and I am grateful to have done this alongside Jonathan Lane, whose CAD experience was invaluable in working to make modifications to the original design and also made it possible to explore alternative materials to use in our version of the scanner. I also thank the team at Advanced Exterior Systems, who were generous in allowing me to make use of their scrap aluminum composite material and professionally cut the necessary panel pieces that comprise the body of the scanner. Finally, my thanks to Gene Lane, who aided us in laser cutting and 3D printing of many of the parts for the scanner. It truly took a team of people to put this together in the time that we did, and I am thankful to have such a talented and knowledgeable group of designers, builders, and DIYers alongside me.
