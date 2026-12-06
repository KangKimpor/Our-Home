import type { CharacterDef, OutfitSelections } from '../game/characters';
import type { ResidentId } from '../game/sharedHomeCore';
import { versionedAssetUrl } from '../game/version';
import { CloseIcon, stopPointer } from './CloseIcon';

interface Props {
  characters: readonly CharacterDef[];
  active: ResidentId;
  outfits: OutfitSelections;
  onSelectResident: (id: ResidentId) => void;
  onPick: (residentId: ResidentId, outfitId: string) => void;
  onClose: () => void;
}

/**
 * Hand-painted wardrobe popover for switching both residents' outfits. Lives in the
 * HUD overlay, outside `.room`, so it never adds sprites to the scene.
 */
export function OutfitPanel({ characters, active, outfits, onSelectResident, onPick, onClose }: Props) {
  const character = characters.find((c) => c.id === active) ?? characters[0];
  const selectedId = outfits[character.id];
  const wardrobeTitle = character.id === 'her' ? 'Her wardrobe' : 'His wardrobe';

  return (
    <section
      id="outfit-picker"
      className="outfit-popover"
      data-testid="outfit-picker"
      aria-label="Choose outfit"
      onPointerDown={stopPointer}
      onPointerMove={stopPointer}
      onPointerUp={stopPointer}
    >
      <div className="decorate-header outfit-header">
        <p className="decorate-title">
          <span className="decorate-kicker">Outfits</span>
          <span className="decorate-slot-name">{wardrobeTitle}</span>
        </p>
        <button
          type="button"
          className="panel-close"
          data-testid="outfit-close"
          aria-label="Close outfits"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>
      <div className="decorate-tabs outfit-tabs" role="tablist" aria-label="Choose resident">
        {characters.map((c) => {
          const isSelected = c.id === character.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              className={`decorate-tab${isSelected ? ' is-selected' : ''}`}
              data-testid={`outfit-tab-${c.id}`}
              aria-selected={isSelected}
              aria-controls="outfit-options"
              onClick={() => onSelectResident(c.id)}
            >
              {c.id === 'her' ? 'Her' : 'Him'}
            </button>
          );
        })}
      </div>
      <div id="outfit-options" className="outfit-grid" role="tabpanel" aria-label={wardrobeTitle}>
        {character.outfits.map((outfit) => {
          const selected = selectedId === outfit.id;
          return (
            <button
              key={outfit.id}
              type="button"
              className={`outfit-option${selected ? ' is-selected' : ''}`}
              data-testid={`outfit-option-${outfit.id}`}
              aria-pressed={selected}
              onClick={() => onPick(character.id, outfit.id)}
            >
              <span className="outfit-thumb">
                <img src={versionedAssetUrl(`/sprites/${outfit.sprite}.png`)} alt="" draggable={false} />
              </span>
              <span className="outfit-label">{outfit.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
