import type { Metadata } from 'next';
import Image from 'next/image';
import { CopyButton } from '@/components/CopyButton';
import { Chapter, Code, Flow, Table } from '@/components/projects/Kit';
import { MrecExplorer } from '@/components/research/MrecExplorer';
import { Figure, GroupedBars, Matrix } from '@/components/viz/Charts';

{/*
  Interested in the research?
  Dataset: huggingface.co/datasets/Franreno/MultilingualReferringExpression
  Questions: work@franreno.com
*/}

export const metadata: Metadata = {
  title: 'Research · Francisco Nogueira',
  description:
    'Comprehension of multilingual expressions referring to target objects in visual inputs. Poster at the CDEL workshop, ECCV 2026.',
};

const POSTER = 'https://curateddata.github.io/assets/posters/cdel2026-52-comprehension-of-multilingual-expressions-referr.pdf';
const CITATION =
  'Nogueira, F. R., Martins, B., & Bernardino, A. (2026). Comprehension of Multilingual Expressions Referring to Target Objects in Visual Inputs. Curated Data for Efficient Learning (CDEL) Workshop at ECCV 2026. arXiv:2511.11427.';

// All numbers below are from the poster (IoU@50, %). A = all 10 languages, E = English only.
const ABLATION_X = ['RefCOCO', 'RefCOCO+', 'RefCOCOg', 'RefDrone', 'MM Ground', 'FG-OVD', 'Overall'];
const ZS_X = ['EN', 'ES', 'FR', 'IT', 'PT', 'NL', 'RU', 'KO', 'ZH', 'DE'];
const LANGS = ['English', 'Chinese', 'German', 'Dutch', 'Spanish', 'French', 'Italian', 'Korean', 'Portuguese', 'Russian'];
const MATRIX_ROWS = ['Overall', 'FG-OVD', 'FineCops-Ref', 'Hindi Visual Genome', 'LocateBench', 'Multimodal Ground', 'RefCLEF', 'RefCOCO', 'RefCOCO+', 'RefCOCOg', 'RefDrone', 'RefOI', 'Toloka'];
const MATRIX = [
  [0.67, 0.58, 0.54, 0.63, 0.65, 0.65, 0.65, 0.62, 0.65, 0.62],
  [0.56, 0.49, 0.42, 0.51, 0.55, 0.56, 0.51, 0.45, 0.57, 0.49],
  [0.6, 0.52, 0.45, 0.57, 0.61, 0.61, 0.6, 0.56, 0.59, 0.57],
  [0.51, 0.45, 0.42, 0.47, 0.49, 0.48, 0.48, 0.46, 0.48, 0.45],
  [0.61, 0.54, 0.43, 0.52, 0.57, 0.58, 0.58, 0.56, 0.57, 0.53],
  [0.53, 0.51, 0.51, 0.55, 0.58, 0.61, 0.54, 0.53, 0.57, 0.51],
  [0.68, 0.58, 0.51, 0.63, 0.61, 0.63, 0.65, 0.63, 0.65, 0.63],
  [0.91, 0.82, 0.82, 0.87, 0.88, 0.88, 0.88, 0.88, 0.89, 0.86],
  [0.75, 0.66, 0.6, 0.68, 0.7, 0.71, 0.7, 0.69, 0.71, 0.68],
  [0.79, 0.71, 0.69, 0.78, 0.79, 0.79, 0.78, 0.73, 0.79, 0.77],
  [0.26, 0.17, 0.2, 0.24, 0.25, 0.25, 0.25, 0.24, 0.25, 0.25],
  [0.92, 0.86, 0.8, 0.92, 0.85, 0.87, 0.87, 0.82, 0.88, 0.82],
  [0.63, 0.57, 0.53, 0.58, 0.6, 0.59, 0.6, 0.56, 0.6, 0.57],
];

const links = [
  { href: POSTER, text: 'Poster (PDF)', primary: true },
  { href: 'https://arxiv.org/abs/2511.11427', text: 'arXiv' },
  { href: 'https://multilingual.franreno.com', text: 'Explorer + live demo' },
  { href: 'https://github.com/franreno/MultilingualReferringExpression-pub', text: 'Code' },
  { href: 'https://huggingface.co/datasets/Franreno/MultilingualReferringExpression', text: 'Dataset' },
  { href: 'https://huggingface.co/MultilingualReferringExpression', text: 'Model' },
];

export default function ResearchPage() {
  return (
    <>
      <header style={{ maxWidth: '76ch' }}>
        <div className="label leaf">Research · MSc thesis · Instituto Superior Técnico</div>
        <h1>Multilingual referring expression comprehension</h1>
        <p className="lede">
          Find the object in an image that a sentence describes, in ten languages, not only English. A dataset of 8
          million expressions and a small model that turns attention into a bounding box.
        </p>
        <p className="authors">
          <strong>Francisco Reis Nogueira</strong>, Bruno Martins, Alexandre Bernardino
          <small>INESC-ID and ISR-Lisboa, Instituto Superior Técnico, Universidade de Lisboa</small>
        </p>
        <a className="venue-badge" href="https://curateddata.github.io" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <span className="orb">✦</span>
          Poster at CDEL, the Curated Data for Efficient Learning workshop · ECCV 2026 · Malmö
        </a>
        <div className="actions" style={{ marginTop: 16 }}>
          {links.map((l) => (
            <a key={l.href} className={`btn${l.primary ? ' primary' : ''}`} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.text}
            </a>
          ))}
        </div>
      </header>

      <section className="section grid-3">
        <div className="stat"><b>86.9%</b><span>IoU@50 on RefCOCO across all 10 languages (91.3% in English)</span></div>
        <div className="stat"><b>2–4 pt</b><span>gap from English for Romance languages</span></div>
        <div className="stat"><b>×2</b><span>multilingual training nearly doubles overall accuracy: 31.5% → 62.6%</span></div>
        <div className="stat"><b>469M</b><span>parameters, of which about 35M are trainable</span></div>
        <div className="stat"><b>17× smaller</b><span>than Qwen3-VL-8B, and still ahead on average zero-shot</span></div>
        <div className="stat"><b>Open</b><span>dataset, weights and code</span></div>
      </section>

      <Chapter n="01" title="The problem">
        <p>
          Referring expression comprehension finds one object in an image from a sentence such as “the second wine glass
          from the left”. Research is almost all in English. A Portuguese or Korean speaker who asks the same question gets
          a worse answer, or none.
        </p>
        <Figure title="One question, three languages" caption="“The second wine glass from the left”, asked in Russian, English and Italian. Green: ground truth. Red: prediction. The boxes are nearly the same in every language.">
          <div className="poster-fig">
            <Image src="/research/wine-glasses.jpg" alt="Three copies of a photo of wine glasses, each with the same box around the second glass, with the question in Russian, English and Italian." width={1800} height={506} />
          </div>
        </Figure>
      </Chapter>

      <Chapter n="02" title="The dataset">
        <p>
          We unified 12 English benchmarks (RefCOCO, RefCOCO+, RefCOCOg, RefCLEF, FineCops-Ref, FG-OVD, RefDrone, RefOI,
          Hindi Visual Genome, Multimodal Ground, Toloka VQA and LocateBench) and expanded them to 10 languages. They cover
          everyday scenes, aerial images, fine-grained attributes and question formats.
        </p>
        <section className="grid-3 stats-5">
          {[
            ['12', 'source benchmarks'],
            ['10', 'languages'],
            ['≈8M', 'expressions'],
            ['177.6K', 'images'],
            ['336.9K', 'annotated objects'],
          ].map(([b, s]) => (
            <div key={s} className="stat"><b>{b}</b><span>{s}</span></div>
          ))}
        </section>
        <Flow
          steps={[
            { title: 'Translate', text: 'TowerInstruct-7B translates every English expression into 9 languages.', tone: 'aqua' },
            { title: 'Score', text: 'COMETKiwi estimates quality without a reference. A per-language threshold flags weak translations.', tone: 'amber' },
            { title: 'Enhance', text: 'About 3.7M flagged expressions are translated again by Gemini 2.0 Flash Lite, which also sees the image and the target box.', tone: 'leaf' },
          ]}
        />
        <Figure
          title="One target, ten languages"
          caption={<>Real samples from the dataset explorer. <b>Explore</b> shows the ground-truth box in every language. <b>Find it</b> hides the box: you read the sentence and click the object, like the model does. More samples and the live model on <a href="https://multilingual.franreno.com" target="_blank" rel="noopener noreferrer">multilingual.franreno.com</a>.</>}
        >
          <MrecExplorer />
        </Figure>
      </Chapter>

      <Chapter n="03" title="The model">
        <p>
          Frozen SigLIP2 encoders read the image as 576 patches and the sentence as tokens. Four layers of bidirectional
          fusion let the two streams talk. Then a single text query attends over the image and produces a 24 × 24
          attention map.
        </p>
        <Figure title="Attention-anchored architecture" caption="From the poster. The anchor step is not differentiable; the residual MLP learns the final correction.">
          <div className="poster-fig">
            <Image src="/research/architecture.png" alt="Architecture diagram: image and expression go through SigLIP2 encoders, bidirectional fusion and cross-attention to a 24 by 24 attention map, then an anchor box and an MLP residual to the predicted box." width={1600} height={805} />
          </div>
        </Figure>
        <p>
          <strong>From attention to a box.</strong> The model treats the attention map as a 2-D probability distribution.
          It takes the 10th and 90th percentiles along each axis, which gives a tight anchor that covers the central 80% of
          the attention and ignores outliers. A small MLP then refines that anchor in logit space.
        </p>
        <div className="grid-2">
          <Code title="TRAINING_LOSS">{`L = 5.0 · L1  +  2.0 · GIoU  +  0.2 · L_attn

L_attn = KL( p_target ‖ a_norm )
  p_target: the ground-truth box,
            rasterized on the 24×24 grid
  a_norm:   the normalized attention map`}</Code>
          <Figure title="Where it looks" caption="Cross-attention concentrates on the referred object; the percentile anchor plus residual turns it into a tight box.">
            <div className="poster-fig">
              <Image src="/research/attention-maps.jpg" alt="Six examples with attention heat maps over the referred objects: a soap dispenser, a mirror, a trash can, a silver car, a man on a bench and a red tricycle." width={1700} height={856} />
            </div>
          </Figure>
        </div>
      </Chapter>

      <Chapter n="04" title="Results">
        <div className="grid-2">
          <Figure title="Anchoring beats direct regression" caption="IoU@50 over all 10 languages. Both variants share the decoder; only the prediction head differs. The biggest gains are on small or visually complex targets.">
            <GroupedBars
              x={ABLATION_X}
              xLabel="Dataset"
              unit="%"
              max={100}
              label="Grouped bars: attention-anchored versus direct regression, IoU@50 per dataset"
              series={[
                { name: 'Attention-anchored', values: [86.9, 68.9, 76.5, 23.6, 54.4, 51.2, 62.5] },
                { name: 'Direct regression', values: [79.4, 57.8, 65.2, 7.5, 21.6, 36.9, 54.2] },
              ]}
            />
          </Figure>
          <Figure title="Ours (469M) against zero-shot Qwen3-VL-8B" caption="IoU@50 per language. Ours wins in 8 of 10 languages and on average (62.5 vs 61.5); Chinese and German are the exceptions.">
            <GroupedBars
              x={ZS_X}
              xLabel="Language"
              unit="%"
              max={100}
              label="Grouped bars: our model versus zero-shot Qwen3-VL-8B, IoU@50 per language"
              series={[
                { name: 'Ours (469M)', values: [67.2, 64.6, 64.8, 64.5, 64.5, 62.7, 62.2, 61.5, 58.3, 54.1] },
                { name: 'Qwen3-VL-8B', values: [63.5, 62.1, 62.7, 61.7, 61.8, 59.9, 61.9, 59.5, 59.6, 61.9] },
              ]}
            />
          </Figure>
        </div>
        <p>
          Against the strongest published systems, most of them far larger and English-only, the model holds its own. On
          RefCOCO it passes Grounding DINO (90.8) and OFA-Large (89.3) in English. It beats GPT-4o on LocateBench and
          NGDINO-T on the aerial RefDrone benchmark.
        </p>
        <Table
          head={['Dataset', 'Strongest published baseline', 'Params', 'Baseline', 'Ours (all langs)', 'Ours (English)']}
          rows={[
            ['RefCOCO', 'CogVLM', '17B', <b key="a">92.0</b>, '86.9', '91.3'],
            ['RefCOCO+', 'CogVLM', '17B', <b key="b">88.5</b>, '68.9', '74.6'],
            ['RefCOCOg', 'CogVLM', '17B', <b key="c">89.7</b>, '76.5', '79.3'],
            ['RefCLEF', 'LMSVA', 'n/r', <b key="d">73.0</b>, '61.8', '68.1'],
            ['LocateBench', 'GPT-4o', 'n/d', '60.4', '55.2', <b key="e">61.4</b>],
            ['RefDrone', 'NGDINO-T', '~172M', '21.8', '23.6', <b key="f">25.7</b>],
            ['FineCops-Ref', 'CogVLM', '17B', <b key="g">78.2</b>, '56.8', '60.3'],
            ['Toloka VQA', 'wztxy89', 'n/r', <b key="h">83.4</b>, '58.3', '62.6'],
            [<b key="i">Overall</b>, '12 datasets', '', '', <b key="j">62.5</b>, <b key="k">67.2</b>],
          ]}
        />
      </Chapter>

      <Chapter n="05" title="Across languages">
        <p>
          English sets the ceiling. Spanish, French, Italian and Portuguese stay within about 2.5 points of it. Chinese and
          German show the largest gaps. Training on all languages together also improves English by 15.1 points: the
          languages help each other instead of competing.
        </p>
        <Figure title="IoU@50 per dataset and language" caption="Rebuilt from the poster’s heatmap. Hover a cell to follow its row and column.">
          <Matrix rows={MATRIX_ROWS} cols={LANGS} values={MATRIX} label="Matrix of IoU@50 per dataset (rows) and language (columns)" />
        </Figure>
        <Figure title="The same cat, six languages" caption="“What do cats wear for fashion or identification?” asked in Russian, Spanish, German, Italian, English and Portuguese. IoU stays between 0.80 and 0.85 in every language.">
          <div className="poster-fig">
            <Image src="/research/cats.jpg" alt="Six copies of a photo of a kitten next to a laptop, each with a box on the kitten's collar and the question in a different language." width={1600} height={970} />
          </div>
        </Figure>
      </Chapter>

      <Chapter n="06" title="Cite">
        <pre className="cite">{CITATION}</pre>
        <div className="actions">
          <CopyButton text={CITATION} />
          <a className="btn" href={POSTER} target="_blank" rel="noopener noreferrer">Poster (PDF)</a>
          <a className="btn" href="https://arxiv.org/abs/2511.11427" target="_blank" rel="noopener noreferrer">arXiv</a>
        </div>
      </Chapter>
    </>
  );
}
