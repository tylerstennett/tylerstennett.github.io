---
title: Talks
permalink: /talks/
---

<ul class="entries talks">
{% assign talks = site.data.talks | sort: "date" | reverse %}
{% for talk in talks %}
  <li>
    <time datetime="{{ talk.date | date_to_xmlschema }}">{{ talk.date | date: "%B %Y" }}</time>
    <div>
      <h2>{{ talk.title }}</h2>
      <p class="meta">{{ talk.event }} <span>&middot; {{ talk.location }}</span></p>
      {% if talk.links %}
      <div class="resources">
        {% for link in talk.links %}<a href="{{ link[1] }}">{{ link[0] | capitalize }}</a>{% endfor %}
      </div>
      {% endif %}
    </div>
  </li>
{% endfor %}
</ul>
