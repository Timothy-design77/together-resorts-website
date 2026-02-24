import { useState } from 'react';

const PropertyGallery = ({ images }) => {
    const [activeImage, setActiveImage] = useState(images.hero);

    return (
        <div className="property-gallery">
            <div className="gallery-hero-wrapper">
                <img src={activeImage} alt="Property featured" className="gallery-hero-image" />
            </div>
            {images.gallery && images.gallery.length > 0 && (
                <div className="gallery-thumbnails">
                    {/* Include hero image in thumbnails as well to allow switching back easily */}
                    <button
                        className={`gallery-thumbnail-btn ${activeImage === images.hero ? 'active' : ''}`}
                        onClick={() => setActiveImage(images.hero)}
                    >
                        <img src={images.hero} alt="Thumbnail hero" loading="lazy" />
                    </button>

                    {images.gallery.map((img, idx) => (
                        <button
                            key={idx}
                            className={`gallery-thumbnail-btn ${activeImage === img ? 'active' : ''}`}
                            onClick={() => setActiveImage(img)}
                        >
                            <img src={img} alt={`Thumbnail ${idx + 1}`} loading="lazy" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PropertyGallery;
