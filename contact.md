---
layout: page
title: Contact
lead: "We are looking for motivated students and researchers."
permalink: /contact/
---

<div class="contact-grid" markdown="0">
  <div class="contact-card">
    <h2>Join Us</h2>
    <!-- TODO: 모집 안내 문구를 수정하세요 -->
    <p>KI-STructure Lab is always looking for motivated graduate students (M.S., Ph.D., integrated M.S.–Ph.D.),
    post-doctoral researchers and undergraduate interns interested in composite structures,
    structural design, computational mechanics and experiments.</p>
    <p>If you are interested, please send your CV and a brief statement of research interests to the PI by email.</p>
    <p class="muted">[Placeholder] 대학원 진학 및 학부연구생 문의를 환영합니다. 이메일로 연락 주세요.</p>
  </div>
  <div class="contact-card">
    <h2>Contact</h2>
    <ul class="contact-list">
      <li><span>Address</span>{{ site.lab.address }}<br>{{ site.lab.affiliation }}</li>
      <li><span>Email</span><a href="mailto:{{ site.lab.email }}">{{ site.lab.email }}</a></li>
      <li><span>Tel</span>{{ site.lab.phone }}</li>
    </ul>
  </div>
</div>

{% if site.lab.map_embed_url and site.lab.map_embed_url != "" %}
<h2>Location</h2>
<div class="map"><iframe src="{{ site.lab.map_embed_url }}" loading="lazy" title="Map" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe></div>
{% if site.lab.map_links %}<p class="map-links">{% for l in site.lab.map_links %}<a class="btn-outline" href="{{ l.url }}" target="_blank" rel="noopener">{{ l.title }}</a>{% endfor %}</p>{% endif %}
{% endif %}
