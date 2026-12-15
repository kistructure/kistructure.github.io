---
layout: page
title: Introduction
lead: "Designing lighter, stronger and smarter composite structures."
permalink: /about/
narrow: true
---

<!-- TODO: 아래 소개 문구는 예시입니다. 연구실 소개로 바꿔주세요. -->

**KI-STructure Lab** is a research group focused on the design of composite structures.
We study how fiber-reinforced composite materials can be designed, analyzed and tested
to build structures that are lighter, stronger and more reliable than conventional ones.

Our research spans the full cycle of composite structural design — from material and
laminate design, through numerical analysis and optimization, to manufacturing and
experimental validation. *[Placeholder: add application areas such as aerospace,
automotive, energy or civil structures.]*

## Vision

*[Placeholder] Write the lab's vision or mission statement here.*

## Research Areas

{% for r in site.data.research %}
- **{{ r.title }}** — {{ r.summary }}
{% endfor %}

See [Research Topics]({{ '/about/research/' | relative_url }}) for details.
