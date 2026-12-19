---
title: Publications
permalink: /publications/
---

<div class="pub-tools">
  <p>For the latest list of my publications, see <a href="{{ site.scholar_url | escape }}">Google Scholar</a>.</p>
  <label class="pub-search" hidden>
    {% include icon.html name="search" %}
    <input type="search" placeholder="Search publications" aria-label="Search publications by title, author, venue, or year">
  </label>
</div>
<p class="search-status" role="status"></p>

{% assign years = site.data.publications | map: "year" | uniq | sort | reverse %}
{% for y in years %}
<section class="year-group">
  <h2>{{ y }}</h2>
  <div>
    {% assign in_year = site.data.publications | where: "year", y %}
    {% for pub in in_year %}{% include publication.html pub=pub %}{% endfor %}
  </div>
</section>
{% endfor %}

<script type="module">
  {% include publication-search.js %}
</script>
