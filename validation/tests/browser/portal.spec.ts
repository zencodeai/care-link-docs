import {test,expect} from '@playwright/test';
test('home, deep links, responsive layout',async({page})=>{
 await page.goto('./'); await expect(page.getByRole('heading',{name:'Understand CARE-Link'})).toBeVisible();
 await page.getByRole('link',{name:'Start with the introduction'}).click();await expect(page.getByRole('heading',{name:'Introduction',exact:true})).toBeVisible();
 await page.goto('./architecture/'); await page.getByRole('button',{name:'Bounded agent runtime'}).click(); await expect(page.getByRole('heading',{name:'Bounded agent runtime'})).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy();
});
test('roles, workflow filters, validation persistence',async({page})=>{
 await page.goto('./features/');await page.getByLabel('Role',{exact:true}).selectOption('worker');await expect(page.getByRole('heading',{name:'Crisis worker role-player'})).toBeVisible();await expect(page.getByRole('heading',{name:'Carer',exact:true})).toHaveCount(0);
 await page.goto('./validate/');const first=page.getByRole('group',{name:'Step 1'});await first.getByLabel('Pass',{exact:true}).check();await expect(page.getByRole('status').filter({hasText:'1 of 3 steps marked'})).toBeVisible();
 await page.reload();await expect(first.getByLabel('Pass',{exact:true})).toBeChecked();const download=page.waitForEvent('download');await page.getByRole('button',{name:'Download JSON report'}).click();expect((await download).suggestedFilename()).toContain('validation.json');
 await page.getByRole('button',{name:'Reset this scenario'}).click();await expect(first.getByLabel('Not tested',{exact:true})).toBeChecked();
});

import AxeBuilder from '@axe-core/playwright';
test('search and accessibility',async({page})=>{
 await page.goto('./');
 await page.getByRole('button',{name:/search/i}).first().click();
 await page.locator('input[type="text"], input[type="search"]').filter({visible:true}).first().fill('governance');
 await expect(page.getByRole('link',{name:/Governance model/i}).first()).toBeVisible({timeout:10000});
 await page.keyboard.press('Escape');
 for(const route of ['./','./features/','./validate/','./architecture/']){
   await page.goto(route);
   const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
   expect(results.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
 }
});

test('reader layout and visual snapshots', async ({page},testInfo)=>{
  await page.goto('./'); await page.screenshot({path:testInfo.outputPath('home.png'),fullPage:true});
  await page.goto('./architecture/'); await page.screenshot({path:testInfo.outputPath('architecture.png'),fullPage:true});
  for (const route of ['./','./discover/','./features/','./use/','./validate/','./projects/care-link/','./projects/care-link-demo/','./architecture/','./security/','./governance/','./ai-agents/','./engineering/','./engineering/low-level-design/','./references/','./references/glossary/']){
    const response=await page.goto(route); expect(response?.ok() || response?.status()===304, route+': HTTP '+response?.status()).toBeTruthy(); await expect(page.getByRole('heading',{level:1})).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy();
  }
});

test('dark theme and static reading fallback',async({page,browser,baseURL})=>{
  await page.emulateMedia({colorScheme:'dark'});
  await page.goto('./validate/');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
  const context=await browser.newContext({javaScriptEnabled:false});
  try {
    const staticPage=await context.newPage();
    await staticPage.goto(new URL('architecture/',baseURL).href);
    await expect(staticPage.getByRole('heading',{name:'Component reference'})).toBeVisible();
    await expect(staticPage.getByRole('cell',{name:'Bounded agent runtime',exact:true})).toBeVisible();
  } finally {await context.close();}
});

test('audience group and role controls align', async ({page}, testInfo)=>{
  for (const route of ['./features/', './use/']) {
    await page.goto(route);
    const group = page.getByLabel('Audience group', {exact:true});
    const role = page.getByLabel('Role', {exact:true});
    await expect(group).toBeVisible();
    await expect(role).toBeVisible();
    const rects = await page.locator('.cl-controls').evaluate(el =>
      Array.from(el.querySelectorAll('label, select')).map(node => {
        const {x,y,width,height} = node.getBoundingClientRect();
        return {x,y,width,height};
      })
    );
    const [groupLabel, groupSelect, roleLabel, roleSelect] = rects;
    expect(Math.abs(groupSelect.height-roleSelect.height)).toBeLessThanOrEqual(1);
    expect(Math.abs((groupSelect.y-groupLabel.y-groupLabel.height)-(roleSelect.y-roleLabel.y-roleLabel.height))).toBeLessThanOrEqual(1);
    if (Math.abs(groupLabel.x-roleLabel.x) > 1) {
      expect(Math.abs(groupLabel.y-roleLabel.y)).toBeLessThanOrEqual(1);
      expect(Math.abs(groupSelect.y-roleSelect.y)).toBeLessThanOrEqual(1);
      expect(Math.abs(groupSelect.width-roleSelect.width)).toBeLessThanOrEqual(1);
    } else {
      expect(roleLabel.y).toBeGreaterThanOrEqual(groupSelect.y+groupSelect.height);
      expect(Math.abs(groupSelect.x-roleSelect.x)).toBeLessThanOrEqual(1);
      expect(Math.abs(groupSelect.width-roleSelect.width)).toBeLessThanOrEqual(1);
    }
    await group.selectOption('Workforce');
    await role.selectOption('worker');
    if (route === './features/') {
      await expect(page.getByRole('heading',{name:'Crisis worker role-player'})).toBeVisible();
      await page.locator('.cl-controls').screenshot({path:testInfo.outputPath('feature-filters.png')});
    }
  }
});
