import { Image as ImageIcon } from 'lucide-react';
import { ProjectAsset } from '../../types/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { uiStrings } from '../../data/ui';

interface AssetFrameProps {
  asset: ProjectAsset;
  className?: string;
}

const ratioClass: Record<ProjectAsset['aspectRatio'], string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
};

export function AssetFrame({ asset, className = '' }: AssetFrameProps) {
  const { lang } = useLanguage();

  if (asset.src) {
    return (
      <figure className={`overflow-hidden rounded-xl border border-editorial-border bg-editorial-surface ${className}`}>
        <img
          src={asset.src}
          alt={asset.alt[lang]}
          loading="lazy"
          className={`w-full object-cover ${ratioClass[asset.aspectRatio]}`}
        />
        <figcaption className="border-t border-editorial-border px-4 py-3">
          <p className="text-xs font-semibold text-editorial-ink">{asset.label[lang]}</p>
          {asset.description?.[lang] && (
            <p className="mt-1 text-xs leading-relaxed text-editorial-slate">
              {asset.description[lang]}
            </p>
          )}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={`flex flex-col justify-between overflow-hidden rounded-xl border border-dashed border-editorial-border bg-editorial-subtle/80 ${className}`}
    >
      <div className={`flex flex-col items-center justify-center p-6 text-center ${ratioClass[asset.aspectRatio]}`}>
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-editorial-border bg-editorial-surface text-editorial-accent">
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="mb-1.5 inline-block rounded-full border border-editorial-border bg-editorial-surface px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-editorial-muted">
          {uiStrings.portfolio.placeholderTag[lang]}
        </span>
        <p className="mt-1 max-w-md text-xs leading-relaxed text-editorial-slate">
          {asset.placeholderNote[lang]}
        </p>
      </div>
      <figcaption className="border-t border-editorial-border bg-editorial-surface/70 px-4 py-3 text-xs font-medium text-editorial-ink">
        {asset.label[lang]}
      </figcaption>
    </figure>
  );
}
