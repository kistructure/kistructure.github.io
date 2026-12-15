---
layout: page
title: Contact
lead: "We are looking for motivated students and researchers."
permalink: /contact/
---

<div class="contact-grid" markdown="0">
  <div class="contact-card">
    <h2>Join Us</h2>
    <p>KI-STructure Lab은 복합재료와 구조 설계의 미래를 함께 열어갈 열정적이고 도전적인 연구자를 언제나 환영합니다.<br>
    학생 연구원, 인턴, 박사후연구원(Post-doc) 지원 및 진학 관련 문의는 CV를 첨부하여 {% include protect.html value=site.lab.email type="email" %} 로 연락 주시기 바랍니다.</p>
    <p>KI-STructure Lab always welcomes passionate and motivated researchers to shape the future of composite structures with us. For inquiries about graduate study, internships, or postdoctoral positions, please send your CV to {% include protect.html value=site.lab.email type="email" %}.</p>
  </div>
  <div class="contact-card">
    <h2>Contact</h2>
    <ul class="contact-list">
      <li><span>Address</span>{{ site.lab.address }}<br>{{ site.lab.affiliation }}</li>
      <li><span>Email</span>{% include protect.html value=site.lab.email type="email" %}</li>
      <li><span>Tel</span>{% include protect.html value=site.lab.phone type="tel" %}</li>
    </ul>
  </div>
</div>

{% if site.lab.map_embed_url and site.lab.map_embed_url != "" %}
<h2>Location</h2>
<p class="location-address">{{ site.lab.address }}</p>
<div class="map"><iframe src="{{ site.lab.map_embed_url }}" loading="lazy" title="Map" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe></div>
{% if site.lab.map_links %}<p class="map-links">{% for l in site.lab.map_links %}<a class="btn-outline" href="{{ l.url }}" target="_blank" rel="noopener">{{ l.title }}</a>{% endfor %}</p>{% endif %}
{% endif %}
