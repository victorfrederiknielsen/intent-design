<div id="t" style={{ width: 600 }}>
  <Button icon="plus">a</Button><Button variant="outline" size="sm">b</Button><Button variant="ghost" size="xs" disabled>c</Button><Button href="#x">d</Button><TextButton>e</TextButton><IconButton icon="copy" label="f" />
  <Form label="g" onCancel={() => {}} error="h"><Field label="i" hint="j" defaultValue="k" /><Field label="l" error="m" multiline /><Field label="n" disabled /></Form>
  <Select label="o" options={['p', { value: 'q', label: 'Q' }]} /><Select label="r" quiet options={['s']} /><Switch defaultChecked>t</Switch><Switch disabled>u</Switch>
  <Setting title="v" text="w" meta="x" /><Segmented label="y" options={['one', 'two']} /><Choices label="z" options={[{ value: 'me', label: 'I', text: 'do' }, 'you']} />
  <Status>1</Status><Status tone="running" since={Date.now() - 400000} /><Status tone="done">2</Status><Status tone="fail">3</Status><Status tone="you" href="#y">4</Status><Working label="5" /><Loading now>6</Loading>
  <Badge>7</Badge><Badge tone="running" works>8</Badge><Badge tone="you">9</Badge><Progress done={3} total={8} /><Progress done={8} total={8} /><Blocks items={[{ state: 'done' }, { state: 'open' }, { state: 'working' }, { state: 'todo' }]} />
  <Dialog title="10" actions={<Button>11</Button>}>12</Dialog><Dialog side over="13" title="14">15</Dialog><Popover label="16">17<Button size="sm">18</Button></Popover>
  <Several label="19" all="20" many="21" options={['22', '23']} value={['22']} onChange={() => {}} /><Menu label="24" items={[{ heading: '25' }, { label: '26', checked: true }, { label: '27', checked: false }, '-', { label: '28', icon: 'copy', hint: 'C' }, { label: '29', danger: true, disabled: true }]} />
  <Palette placeholder="30" groups={[{ items: [{ label: '31', state: 'running', meta: '32', hint: '33' }] }, { label: '34', items: [{ label: '35', icon: 'target' }] }]} /></div>
