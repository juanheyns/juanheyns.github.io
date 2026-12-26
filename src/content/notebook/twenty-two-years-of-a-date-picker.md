---
year: 2004
number: 1
title: Twenty-two years of a date picker
posted: 2026-12-14
summary: In 2004 I wrote a date picker for Java Swing. I still maintain it.
repos:
  - { label: JDatePicker/JDatePicker, href: "https://github.com/JDatePicker/JDatePicker" }
---

In 2004 I wrote a date picker for Java Swing. We were building a desktop application for a mine, and Swing had no official date picker. Looking back, building a UI app in Swing was a classic "use the tool you already know" trap rather than picking the best tool for the job - Swing was rough for UIs, and outside of IntelliJ IDEA (and some other technical tools), very few Swing apps ever really took off.

The history I still have starts in November 2008, when the code went into Subversion and onto Maven Central. In 2014 it moved to GitHub, where JDatePicker is today.

The project also had its own site, jdatepicker.org, where I posted news and release notes. It went offline sometime after October 2022, but the Wayback Machine still has a copy. These are those posts, summarized.

<span class="note">2008 update</span> The project had been quiet for a while, but people were still interested, so I picked it up again. It got a new home page, and JC Oosthuizen adapted the build to work with Maven.

<span class="note">2010 update</span> Another quiet period, but feature requests kept coming in, and most of them went into version 1.3.0. Date formatting was added. The model became an interface you could implement yourself, so the picker could work with a Calendar, a Date, a Joda DateMidnight or any other date object. The model also supported bound bean properties, which made it work well with JGoodies Binding. I added some examples to the source too.

<span class="note">2012 update</span> Version 1.3.3 fixed defects in the i18n strings and added 26 translations, picked up from the application's Locale. Not all of them were tested, so I relied on the community to report mistakes. To fix the translation problems the component factory became stateful, and a delete icon replaced the "clear" text for clearing the selected value. The site moved to WordPress. This release never made it to Maven Central, because Central disabled its legacy syncs that August. Anything after 1.3.2 had to be downloaded from SourceForge or checked out from the tag in Subversion.

<span class="note">2014 update</span> The source moved from SourceForge to GitHub. There were issues to fix and I wanted the community to be able to suggest improvements, and SVN didn't stack up against git with pull requests. Issues were tracked on GitHub from then on. Version 1.3.4 followed a week later and was mostly about the migration. It went back onto Maven Central through Sonatype, and because the project now had its own domain, the groupId changed from `net.sourceforge.jdatepicker` to `org.jdatepicker`.

<span class="note">it just kept working</span>The commits come in bursts: 2010, 2014 to 2015, and again in 2026. Between them, people kept using it. Versions 2.0.0 and 2.0.1 came out in January 2026.

<span class="note">2026 update</span>
What I learned is that a lot of open source software is maintained by single contributors, and it's a bit of a thankless job. We've all got professional careers as well, and we spend time creating and maintaining software partly because we like our craft, but also because it "gives back", or whatever your motivation might be. 

It's evident from the long stretches of no commits to the repository, that no one really cares to maintain it. From time to time I had students doing a classroom assignment where they had to find an open source project to contribute to, and I've had some interest like that.

Reflecting back, I think the impact it had was sufficient to justify the effort I put into it. I was looking at the download stats for the last few months (Sonatype used to have longer term metrics, but I can't find that level of detail anymore):

<figure class="slip shot" style="--ratio: 0.292">

![Sonatype download metrics for org.jdatepicker over the last 3 months: 37.7K total downloads (16.0K in October, 12.5K in November, 9.2K in December), 3.6K unique sources and 346 companies.](../../assets/jdatepicker-downloads.png)

</figure>

I have a theory of what will happen to open source projects like these: they might be absorbed / donated to a bigger open source organization that has token budgets to maintain it in future without much human involvement. The usage does seem to be on a downward trend though, maybe as agents get better at coding, they just build small utility components like this from scratch whenever a developer needs a date picker. And who still develops UIs in Swing!

So long and thanks for all the fish!
