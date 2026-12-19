---
title: Teaching
permalink: /teaching/
---

<ul class="entries">
{% for entry in site.data.teaching %}
  <li>
    <span class="term">{{ entry.term }}</span>
    <div>
      <h2>{{ entry.course }}</h2>
      <p class="meta">{{ entry.role }} &middot; {{ entry.institution }}</p>
      {% if entry.description %}<p>{{ entry.description }}</p>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>
