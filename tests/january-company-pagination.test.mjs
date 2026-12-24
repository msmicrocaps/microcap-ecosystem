import test from 'node:test';
import assert from 'node:assert/strict';
import {getJanuaryRoster} from '../lib/january-company-roster.js';
import {uploadedJanuaryCompanies} from '../lib/january-company-roster-data.js';
import {filterCompanies,paginateCompanies,COMPANIES_PER_PAGE} from '../lib/company-selection-pagination.js';
import {validateSelections} from '../app/api/company-selections/route.js';

test('all uploaded ticker labels and existing company picks remain available without duplicate companies',()=>{
 const {companies,complete}=getJanuaryRoster({});
 const tickers=companies.flatMap(c=>[c.ticker,...c.aliases]);
 assert.equal(complete,true);assert.equal(uploadedJanuaryCompanies.length,466);assert.equal(tickers.length,new Set(tickers).size);assert.equal(companies.length,450);
 assert.ok(uploadedJanuaryCompanies.every(c=>tickers.includes(c.ticker)));
 assert.ok(['SYRA','POWW','BOF'].every(t=>tickers.includes(t)));
 assert.equal(filterCompanies(companies,'CPHRF').length,1);assert.equal(filterCompanies(companies,'CPHRF')[0].ticker,'CPH.TO');
 assert.equal(filterCompanies(companies,'TWOC')[0].name,'TWOC');
});
test('pagination covers all companies exactly once; filtered search applies across the entire roster',()=>{
 const {companies}=getJanuaryRoster({});
 const first=paginateCompanies(companies,1);assert.equal(COMPANIES_PER_PAGE,20);assert.equal(first.items.length,20);assert.equal(first.pageCount,23);assert.equal(first.start,1);assert.equal(first.end,20);
 const last=paginateCompanies(companies,99);assert.equal(last.currentPage,23);assert.equal(last.items.length,10);assert.equal(last.start,441);assert.equal(last.end,450);
 const all=Array.from({length:first.pageCount},(_,i)=>paginateCompanies(companies,i+1).items).flat();assert.deepEqual(all,companies);
 const results=filterCompanies(companies,'ZYXI');assert.equal(results.length,1);assert.equal(paginateCompanies(results,23).currentPage,1);assert.equal(paginateCompanies(results,1).items[0].ticker,'ZYXI');
 assert.equal(paginateCompanies([],1).items.length,0);assert.equal(paginateCompanies([],1).start,0);
 const picks=validateSelections({email:'test@example.test',selected:[first.items[0].ticker,last.items[0].ticker],suggestions:[]},{companies});assert.equal(picks.selected.length,2);
});
