import { useState } from 'react';
import { SPECIES_EMOJI } from '../labels';
import type { Species } from '../model';
import './PetImage.scss';

interface PetImageProps {
  src: string;
  alt: string;
  species: Species;
}

function PetImage({ src, alt, species }: PetImageProps) {
  const [isFailed, setIsFailed] = useState(false);

  if (!src || isFailed) {
    return (
      <div className="pet-image pet-image--placeholder" role="img" aria-label={alt}>
        <span aria-hidden="true">{SPECIES_EMOJI[species]}</span>
      </div>
    );
  }

  return <img className="pet-image" src={src} alt={alt} loading="lazy" onError={() => setIsFailed(true)} />;
}

export default PetImage;
