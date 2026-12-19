---
title: News
permalink: /news/
---

<ul class="entries news">
{% for post in site.posts %}
  <li>
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>
    <div>
      <h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
      {{ post.content }}
    </div>
  </li>
{% endfor %}
</ul>
