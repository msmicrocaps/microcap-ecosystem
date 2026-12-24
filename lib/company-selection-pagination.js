export const COMPANIES_PER_PAGE = 20;

export function filterCompanies(companies, search) {
  const query = search.trim().toLowerCase();
  return companies.filter(c => [c.name,c.ticker,...c.aliases].some(value => value.toLowerCase().includes(query)));
}

export function paginateCompanies(companies, requestedPage = 1) {
  const pageCount = Math.max(1, Math.ceil(companies.length / COMPANIES_PER_PAGE));
  const currentPage = Math.max(1, Math.min(pageCount, Number.isInteger(requestedPage) ? requestedPage : 1));
  const offset = (currentPage - 1) * COMPANIES_PER_PAGE;
  const items = companies.slice(offset, offset + COMPANIES_PER_PAGE);
  return {items,currentPage,pageCount,start:items.length ? offset + 1 : 0,end:offset + items.length};
}
