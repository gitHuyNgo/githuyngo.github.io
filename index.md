---
layout: homepage
profile_location: Ho Chi Minh City, Vietnam
---

## About Me

I am an undergraduate Computer Science student at the [VNU-HCM University of Information Technology](https://www.uit.edu.vn/). My research interests lie in computer vision, vision-language models, multimodal learning, and information retrieval. I am also an AI Engineer intern at Viettel Networks Corporation.

<!-- TODO: add verified laboratory, supervisor, or research project links if applicable. -->

## Research Interests

<ul class="research-interests">
  <li>
    <i class="fa-solid fa-eye" aria-hidden="true"></i>
    <h3>Computer Vision</h3>
    <p>Visual grounding, image understanding, and fine-grained perception.</p>
  </li>
  <li>
    <i class="fa-solid fa-brain" aria-hidden="true"></i>
    <h3>Vision-Language Models</h3>
    <p>Multimodal reasoning, reliability, and premise understanding.</p>
  </li>
  <li>
    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
    <h3>Information Retrieval</h3>
    <p>Multimodal retrieval and knowledge-grounded question answering.</p>
  </li>
</ul>

{% assign visible_publications = site.data.publications.main | where_exp: 'paper', 'paper.draft != true' %}

## News

{% include news.html publications=visible_publications %}

{% include publications.md publications=visible_publications %}

## Education

{% include career-list.html entries=site.data.education %}

## Industry Experience

{% include career-list.html entries=site.data.experience %}
