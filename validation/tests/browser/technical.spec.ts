import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('interactive architecture views, navigation and export',async({page},testInfo)=>{
  await page.goto('./architecture/');
  const viewer=page.getByRole('region',{name:'Interactive diagram'});
  await expect(viewer.getByRole('heading',{name:'Logical service architecture'})).toBeVisible();
  await viewer.getByRole('button',{name:'Bounded agent runtime',exact:true}).click();
  await expect(viewer.getByRole('heading',{name:'Bounded agent runtime',exact:true})).toBeVisible();
  await expect(viewer.getByRole('link',{name:'Open Bounded agent runtime'})).toHaveAttribute('href','/care-link-docs/architecture/subsystems/runtime/');
  await viewer.getByLabel('Highlight relationship').selectOption('ai');
  await expect(viewer.locator('svg g[data-edge-kind=authority]').first()).toHaveAttribute('opacity','0.16');
  await viewer.getByRole('button',{name:'Zoom in'}).click();
  await expect(viewer.getByText('104%',{exact:true})).toBeVisible();
  await viewer.getByRole('button',{name:'Reset view'}).click();
  await viewer.getByRole('button',{name:'Expand diagram'}).click();
  const dialog=page.getByRole('dialog',{name:'Expanded diagram'});
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button',{name:'Fit diagram'}).click();
  await page.screenshot({path:testInfo.outputPath('expanded-architecture.png')});
  const download=page.waitForEvent('download');
  await dialog.getByRole('button',{name:'Download SVG'}).click();
  expect((await download).suggestedFilename()).toBe('logical.svg');
  await dialog.getByRole('button',{name:'Close expanded view'}).click();
  await expect(dialog).not.toBeVisible();
  await viewer.getByLabel('Architecture view').selectOption('deployment');
  await expect(viewer.getByRole('heading',{name:'Deployment responsibilities'})).toBeVisible();
  await viewer.getByText('Text alternative and relationships').click();
  await expect(viewer.getByRole('link',{name:'Host LM Studio',exact:true})).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy();
});
test('flow catalogue, sequence and technology reference',async({page},testInfo)=>{
  await page.goto('./architecture/flows/');
  await page.getByLabel('Filter topics').fill('inference');
  await expect(page.getByRole('link',{name:/Bounded inference/}).first()).toBeVisible();
  await page.locator('.technical-topic').filter({hasText:'Bounded inference'}).click();
  await expect(page.getByRole('heading',{level:1,name:'Bounded inference'})).toBeVisible();
  const viewer=page.getByRole('region',{name:'Interactive diagram'});
  await viewer.getByLabel('Highlight step').scrollIntoViewIfNeeded();
  await viewer.getByLabel('Highlight step').selectOption('2');
  await expect(viewer.locator('svg g[data-step="2"]')).toHaveAttribute('opacity','1');
  await expect(viewer.locator('svg g[data-step="0"]')).toHaveAttribute('opacity','0.18');
  await viewer.getByText('Text alternative and relationships').click();
  await expect(viewer.getByText('Inference → Host bridge: Submit approved generation',{exact:true})).toBeVisible();
  await page.screenshot({path:testInfo.outputPath('sequence.png')});
  await page.goto('./engineering/technologies/');
  await page.getByLabel('Filter topics').fill('postgresql');
  await page.locator('.technical-topic[href$="/postgresql/"]').click();
  await expect(page.getByRole('heading',{level:1,name:'PostgreSQL'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Official documentation'})).toBeVisible();
});
test('technical search, traceability and evidence',async({page})=>{
  await page.goto('./references/traceability/');
  await page.getByLabel('Record type').selectOption('Invariant');
  await page.getByLabel('Search ID or title').fill('INV-2');
  await expect(page.getByText('INV-2 · Invariant',{exact:true})).toBeVisible();
  await page.getByRole('link',{name:'Invariants and their verification'}).last().click();
  await expect(page.getByRole('heading',{level:1,name:'Invariants and their verification'})).toBeVisible();
  await page.goto('./engineering/technologies/langgraph/');
  await expect(page.getByText('Source binding • LangGraph 1.2.24',{exact:true})).toBeVisible();
  await page.goto('./ai-agents/security/');
  await expect(page.locator('.technical-topic').filter({hasText:'AI trust and threat model'})).toBeVisible();
  await page.getByRole('button',{name:/search/i}).first().click();
  await page.locator('input[type="text"], input[type="search"]').filter({visible:true}).first().fill('LangGraph');
  await expect(page.getByRole('link',{name:/LangGraph/}).first()).toBeVisible({timeout:10000});
});
test('technical pages accessibility and mobile width',async({page})=>{
  for (const route of ['./architecture/','./architecture/flows/referral/','./security/concepts/trust-boundaries/','./engineering/technologies/opa/','./engineering/technologies/','./references/traceability/','./engineering/low-level-design/interfaces/','./engineering/low-level-design/data-model/','./engineering/low-level-design/state-machines/']){
    await page.goto(route);
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBeTruthy();
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
  }
});

test('engineering contract, storage and state registries',async({page})=>{
  await page.goto('./engineering/low-level-design/interfaces/');
  const ops=page.getByLabel('Search operations');
  await ops.scrollIntoViewIfNeeded();await ops.fill('login_start');
  await expect(page.getByRole('heading',{name:'login_start',exact:true})).toBeVisible();
  await page.goto('./engineering/low-level-design/data-model/');
  const records=page.getByLabel('Search records');
  await records.scrollIntoViewIfNeeded();await records.fill('core.session');
  await expect(page.getByRole('heading',{name:'core.session',exact:true})).toBeVisible();
  await page.goto('./engineering/low-level-design/state-machines/');
  const machines=page.getByLabel('Search machines');
  await machines.scrollIntoViewIfNeeded();await machines.fill('session');
  const session=page.locator('.cl-record').filter({has:page.getByRole('heading',{name:'session',exact:true})});
  await session.getByText('Transition index').click();
  await expect(session.getByText(/human_request:/).first()).toBeVisible();
});
