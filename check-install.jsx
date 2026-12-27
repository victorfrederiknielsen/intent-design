<div id="t" style={{ width: 600 }}>
  <Button icon="plus">a</Button><Button variant="outline" size="sm">b</Button><Button variant="ghost" size="xs" disabled>c</Button><Button href="#x">d</Button><TextButton>e</TextButton><IconButton icon="copy" label="f" />
  <Form label="g" onCancel={() => {}} error="h"><Field label="i" hint="j" defaultValue="k" /><Field label="l" error="m" multiline /><Field label="n" disabled /></Form>
  <Select label="o" options={['p', { value: 'q', label: 'Q' }]} /><Select label="r" quiet options={['s']} /><Switch defaultChecked>t</Switch><Switch disabled>u</Switch>
  <Setting title="v" text="w" meta="x" /><Segmented label="y" options={['one', 'two']} /><Choices label="z" options={[{ value: 'me', label: 'I', text: 'do' }, 'you']} />
  <Status>1</Status><Status tone="running" since={Date.now() - 400000} /><Status tone="done">2</Status><Status tone="fail">3</Status><Status tone="you" href="#y">4</Status><Working label="5" /><Loading now>6</Loading>
  <Badge>7</Badge><Badge tone="running" works>8</Badge><Badge tone="you">9</Badge><Progress done={3} total={8} /><Progress done={8} total={8} /><Blocks items={[{ state: 'done' }, { state: 'open' }, { state: 'working' }, { state: 'todo' }]} />
  <Dialog title="10" actions={<Button>11</Button>}>12</Dialog><Dialog side over="13" title="14">15</Dialog><Popover label="16">17<Button size="sm">18</Button></Popover>
  <Several label="19" all="20" many="21" options={['22', '23']} value={['22']} onChange={() => {}} /><Menu label="24" items={[{ heading: '25' }, { label: '26', checked: true }, { label: '27', checked: false }, '-', { label: '28', icon: 'copy', hint: 'C' }, { label: '29', danger: true, disabled: true }]} />
  <Palette placeholder="30" groups={[{ items: [{ label: '31', state: 'running', meta: '32', hint: '33' }] }, { label: '34', items: [{ label: '35', icon: 'target' }] }]} />
  <PageHeader title="36" up="37" right="38" /><PageHeader title="39" /><SectionBar title="40" count={2} right="41" /><BarDetails title="42" note="43" count={1} defaultOpen>44</BarDetails><Inset>45</Inset>
  <LineNote>46</LineNote><LineNote tone="info" action={<TextButton>47</TextButton>}>48</LineNote><LineNote tone="you">49</LineNote><LineNote tone="fail">50</LineNote>
  <WithAside label="51" aside={<AsideSection title="52">53</AsideSection>}>54</WithAside><Table columns={['55', '56']} rows={[['57', '58'], ['59', '60']]} />
  <Row title="61" meta="62" status={<Status>63</Status>} reason="64" age="65" /><Row title="66" reason="67" failed current /><Facts items={[['68', '69'], ['70', null]]} />
  <Markdown html="<h1>71</h1><p>72 <a href='https://x.invalid'>73</a> <code>74</code> <strong>75</strong> <em>x</em></p><h3>76</h3><ul><li>77</li></ul><ol><li><p>78</p><p>79</p></li></ol><pre><code>80</code></pre><blockquote><p>81</p></blockquote><hr><table><thead><tr><th>82</th></tr></thead><tbody><tr><td>83</td></tr></tbody></table>" />
  <Command>84</Command><EventLog events={[{ at: '85', icon: 'check', text: '86', code: '87', end: '88' }, { divider: '89' }, { at: '90', tone: 'running', text: '91' }, { at: '92', tone: 'you', text: '93' }, { at: '94', tone: 'fail', text: '95' }]} />
  <Output text="96" /><Diff lines={['+97', '-98', ' 99']} /><Ask title="100" text="101" actions={<Button size="sm">102</Button>} /><Ask title={['103', '104']} />
  <Decision title="105" open when="106" suggestion="107" why="108" replaces="109" actions={<Button size="sm">110</Button>} /><Decision title="111" when="112" answer="113">114</Decision>
  <Source url="https://github.com/a" /><Source url="https://x.invalid">115</Source><Place url="https://linear.app/x" /></div>
