---
layout: homepage
profile_location: Ho Chi Minh City, Vietnam
---

## About Me
I am a third-year Computer Science undergraduate at the [VNU-HCM University of Information Technology](https://www.uit.edu.vn/).

My research interests lie at the intersection of computer vision, multimodal learning, and information retrieval, with a particular focus on the perception, reasoning, grounding, and reliability of vision-language models (VLMs). I am interested in understanding the limitations of these models and exploring approaches toward more reliable multimodal intelligence.

Previously, I worked as an AI Engineer Intern at Viettel Networks Corporation.

<!-- TODO: add verified laboratory, supervisor, or research project links if applicable. -->

## Research Interests

<ul class="research-interests">
  <li>
    <i class="fa-solid fa-eye" aria-hidden="true"></i>
    <h3>Computer Vision</h3>
    <p>Visual grounding, image understanding, and fine-grained visual perception.</p>
  </li>
  <li>
    <i class="fa-solid fa-brain" aria-hidden="true"></i>
    <h3>Vision-Language Models</h3>
    <p>Visual reasoning, multimodal understanding, and model reliability.</p>
  </li>
  <li>
    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
    <h3>Information Retrieval</h3>
    <p>Multimodal retrieval and knowledge-grounded question answering.</p>
  </li>
</ul>

{% assign visible_publications = site.data.publications.main %}
{% unless site.show_drafts %}
  {% assign visible_publications = visible_publications | where_exp: 'paper', 'paper.draft != true' %}
{% endunless %}

## News

{% include news.html publications=visible_publications %}

{% include publications.md publications=visible_publications %}

## Education

{% assign education_entries = site.data.education %}
{% if site.show_drafts and site.preview_education %}
  {% assign education_entries = site.preview_education %}
  <p class="empty-state">Hypothetical timeline · Local preview</p>
{% endif %}
{% include career-list.html entries=education_entries %}

## Industry Experience

{% include career-list.html entries=site.data.experience %}
