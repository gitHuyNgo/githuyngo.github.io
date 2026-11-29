<h2 id="publications" class="publications-heading">Publications</h2>

{% if include.publications.size > 0 %}
{% assign year_groups = include.publications | group_by: 'year' | sort: 'name' | reverse %}
{% assign papers = '' | split: ',' %}
{% for group in year_groups %}
  {% assign papers = papers | concat: group.items %}
{% endfor %}
{% assign first_authors = papers | where: 'author_role', 'first-author' | size %}
{% assign co_first_authors = papers | where: 'author_role', 'co-first-author' | size %}
{% assign co_authors = papers | where: 'author_role', 'co-author' | size %}
<div class="publications">
<div class="publication-filters" role="group" aria-label="Filter publications by author role" hidden>
  <button type="button" data-filter="all" aria-pressed="true" aria-controls="publication-list" aria-label="All publications ({{ papers.size }})">All ({{ papers.size }})</button>
  <button type="button" data-filter="first-author" aria-pressed="false" aria-controls="publication-list">First Author ({{ first_authors | plus: co_first_authors }})</button>
  <button type="button" data-filter="co-author" aria-pressed="false" aria-controls="publication-list">Co-author ({{ co_authors }})</button>
</div>
<p class="publication-filter-status empty-state visually-hidden" role="status"></p>
<ol id="publication-list" class="bibliography">
{% for link in papers %}
{% assign author_role = link.author_role %}
{% if author_role == 'co-first-author' %}{% assign author_role = 'first-author' %}{% endif %}
<li data-author-role="{{ author_role | escape }}"{% if link.id %} id="{{ link.id | escape }}"{% endif %}>
  <div class="pub-row">
    {% if link.image and link.image != "" %}
    <div class="col-sm-3 abbr">
      <img src="{{ link.image | relative_url }}" alt="{{ link.image_alt | default: link.title | escape }}" class="teaser" loading="lazy">
      {% if link.conference_short %}<span class="badge">{{ link.conference_short | escape }}</span>{% endif %}
    </div>
    {% endif %}
    <div class="col-sm-9">
      <div class="title">{{ link.title | escape }}</div>
      {% include publication-authors.html paper=link index=forloop.index %}
      {% if link.conference %}<div class="periodical">{{ link.conference }}{% if link.year %}<span class="venue-year">,&nbsp;{{ link.year | escape }}</span>{% endif %}</div>{% endif %}
      <div class="links">
        {% if link.pdf and link.pdf != "" %}<a href="{{ link.pdf | relative_url | escape }}" class="btn btn-sm" target="_blank" rel="noopener noreferrer"><i class="fa-regular fa-file-pdf" aria-hidden="true"></i> Paper</a>{% endif %}
        {% if link.publisher and link.publisher != "" %}<a href="{{ link.publisher | escape }}" class="btn btn-sm" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Publisher</a>{% endif %}
        {% if link.code and link.code != "" %}<a href="{{ link.code | relative_url | escape }}" class="btn btn-sm" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-code" aria-hidden="true"></i> Code</a>{% endif %}
        {% if link.dataset and link.dataset != "" %}<a href="{{ link.dataset | relative_url | escape }}" class="btn btn-sm" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-database" aria-hidden="true"></i> Dataset</a>{% endif %}
        {% if link.page and link.page != "" %}<a href="{{ link.page | relative_url | escape }}" class="btn btn-sm" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project Page</a>{% endif %}
        {% if link.bibtex and link.bibtex != "" %}<a href="{{ link.bibtex | relative_url | escape }}" class="btn btn-sm" data-bibtex-title="{{ link.title | escape }}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-quote-right" aria-hidden="true"></i> BibTeX</a>{% endif %}
        {% if link.status == 'accepted' or link.status == 'published' %}<span class="publication-status publication-status-{{ link.status }}">{{ link.status | capitalize }}</span>{% endif %}
        {% if link.notes %}<strong class="publication-note">{{ link.notes | escape }}</strong>{% endif %}
        {% if link.others %}{{ link.others }}{% endif %}
      </div>
    </div>
  </div>
</li>
{% endfor %}
</ol>
<dialog id="bibtex-dialog" class="bibtex-dialog" aria-labelledby="bibtex-heading">
  <div class="bibtex-dialog-header">
    <div>
      <h3 id="bibtex-heading">BibTeX</h3>
      <p class="bibtex-paper-title"></p>
    </div>
    <form method="dialog"><button type="submit" autofocus>Close</button></form>
  </div>
  <pre class="bibtex-preview" tabindex="0" aria-label="BibTeX citation" hidden></pre>
  <div class="bibtex-actions">
    <button type="button" class="bibtex-copy" disabled>Copy BibTeX</button>
    <a class="bibtex-download" download>Download .bib</a>
  </div>
  <p class="bibtex-feedback" role="status"></p>
</dialog>
</div>
{% else %}
<p class="empty-state">No publications listed yet.</p>
{% endif %}
