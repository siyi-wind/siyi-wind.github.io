---
layout: profile
permalink: /
title: "Siyi Du"
excerpt: "Multimodal learning, vision-language models, and computer vision. PhD student at Imperial College London."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section id="about" class="profile-section hero" aria-labelledby="about-heading" data-section>
  <div class="hero-intro">
    <div>
      <span class="eyebrow">Multimodal learning &amp; computer vision</span>
      <h1 id="about-heading"><span class="name-en">Siyi Du</span> <span class="name-zh" lang="zh-Hans">杜思逸</span></h1>
      <p class="hero-role">PhD Student · Imperial College London · s.du23 at imperial.ac.uk</p>
      <div class="intro-copy">
        <p>I am a PhD student in the <a href="https://biomedia.doc.ic.ac.uk/">Biomedical Image Analysis Group (BioMedIA)</a> at Imperial College London, supervised by Dr. <a href="https://cq615.github.io/">Chen Qin</a>. My research focuses on multimodal learning and computer vision, particularly multimodal large language models (MLLMs), understanding, and learning under data scarcity/shift/incompleteness.</p>
        <p>I am currently a research intern at <a href="https://damo.alibaba.com/?language=en">Alibaba DAMO Academy</a>, working on MLLMs and vision-language pretraining for 3D medical data. Previously, I worked on MLLMs for recommendation at Lenovo Research.</p>
        <p class="opportunity-note">I'm seeking full-time roles or internships in AI/ML research and engineering.</p>
      </div>
      <ul class="profile-links" aria-label="Professional profiles">
        <li><a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener noreferrer">Google Scholar</a></li>
        <li><a href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="https://www.linkedin.com/in/{{ site.author.linkedin }}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href="{{ '/files/siyi_CV.pdf' | relative_url }}" target="_blank" rel="noopener">CV (PDF)</a></li>
      </ul>
    </div>
    <img class="portrait" src="{{ '/images/profile.png' | relative_url }}" alt="Siyi Du" width="188" height="188" fetchpriority="high">
  </div>
  <div class="education-note">
    <p>I received my MASc in Electrical and Computer Engineering from the University of British Columbia (2023), working with Prof. <a href="https://bisicl.ece.ubc.ca/rafeef/">Rafeef Garbi</a> at <a href="https://bisicl.ece.ubc.ca/">BiSICL</a> and collaborating with Prof. <a href="https://scholar.google.com/citations?hl=en&amp;user=61DdlkAAAAAJ&amp;view_op=list_works&amp;sortby=pubdate">Ghassan Hamarneh</a> at Simon Fraser University. I received my bachelor's degree in Automation Science (Pattern Recognition) from Beihang University (2021), supervised by Prof. <a href="https://scholar.google.com/citations?view_op=list_works&amp;hl=en&amp;user=gl_tc8IAAAAJ&amp;sortby=pubdate">Zengchang Qin</a>.</p>
  </div>
  <h2 class="highlights-heading">Research highlights</h2>
  <div class="research-highlights">
    {% for topic in site.data.research_topics %}
    <article class="research-highlight">
      <h3><a href="#research" data-highlight-topic="{{ topic.id }}">{{ topic.title }}</a></h3>
      <p>{{ topic.description }}</p>
    </article>
    {% endfor %}
  </div>
</section>

{% include profile/news.html %}
{% include profile/research.html %}
{% include profile/awards.html %}
{% include profile/activities.html %}
