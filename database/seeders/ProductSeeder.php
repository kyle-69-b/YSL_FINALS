<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'slug'          => 'y-eau-de-toilette',
                'name'          => 'Y',
                'concentration' => 'Eau de Toilette',
                'family'        => 'Fresh Aromatic',
                'description'   => 'A fresh & invigorating scent combining apple, ginger & cedarwood.',
                'story'         => 'Y Eau de Toilette is a fresh aromatic declaration of masculine vitality. Inspired by the landscapes of New York and Provence, this scent bridges two worlds — the energy of the city and the serenity of the open terrain. Ginger and bergamot open with electric freshness before giving way to a woody, sensual base anchored in cedarwood and ambergris.',
                'image_key'     => 'y_edt',
                'base_price'    => 98,
                'stock'         => 24,
                'available'     => true,
                'sizes'         => json_encode([
                    ['ml' => 60, 'price' => 3500],
                    ['ml' => 100, 'price' => 5500],
                    ['ml' => 200, 'price' => 11500],
                ]),
                'notes_top'     => 'Apple, Ginger, Bergamot',
                'notes_heart'   => 'Sage, Geranium, Juniper Berry',
                'notes_base'    => 'Cedarwood, Vetiver, Ambergris',
                'ingredients'   => 'Alcohol Denat., Aqua/Water, Parfum/Fragrance, Ethylhexyl Methoxycinnamate, Linalool, Limonene, Citral, Geraniol, Coumarin, Alpha-Isomethyl Ionone, Eugenol, Citronellol, Cinnamal, Farnesol.',
            ],
            [
                'slug'          => 'y-le-parfum',
                'name'          => 'Y',
                'concentration' => 'Le Parfum',
                'family'        => 'Woody Aromatic',
                'description'   => 'Intense & bold — sage, cedarwood & a powerful amber trail.',
                'story'         => 'Y Le Parfum intensifies the original Y DNA into a darker, more magnetic territory. Rich sage and raw cedarwood drive a brooding aromatic heart while ambergris and vetiver ensure a trail that lingers. For the man who leaves a mark.',
                'image_key'     => 'y_edp',
                'base_price'    => 112,
                'stock'         => 3,
                'available'     => true,
                'sizes'         => json_encode([
                    ['ml' => 60, 'price' => 3500],
                    ['ml' => 100, 'price' => 5700],
                ]),
                'notes_top'     => 'Bergamot, Ginger',
                'notes_heart'   => 'Sage, Lavender, Geranium',
                'notes_base'    => 'Cedarwood, Ambergris, Vetiver',
                'ingredients'   => 'Alcohol Denat., Aqua/Water, Parfum/Fragrance, Linalool, Limonene, Coumarin, Citral, Alpha-Isomethyl Ionone, Geraniol, Eugenol, Citronellol, Benzyl Alcohol.',
            ],
            [
                'slug'          => 'libre-intense',
                'name'          => 'Libre',
                'concentration' => 'Intense Eau de Parfum',
                'family'        => 'Floral Oriental',
                'description'   => 'Lavender meets orange blossom — freedom in a bottle.',
                'story'         => 'Libre Intense is a radical act of freedom rendered in scent. Conceived for those who live on their own terms, it fuses lavender herbal cool with the radiant warmth of orange blossom and vanilla musk. The iconic YSL gold flacon holds a fragrance both tender and fierce.',
                'image_key'     => 'libre',
                'base_price'    => 125,
                'stock'         => 18,
                'available'     => true,
                'sizes'         => json_encode([
                    ['ml' => 50, 'price' => 3700],
                    ['ml' => 90, 'price' => 6500],
                ]),
                'notes_top'     => 'Mandarin, Lavender, Neroli',
                'notes_heart'   => 'Orange Blossom, Jasmine',
                'notes_base'    => 'Vanilla, Musk, Tonka Bean',
                'ingredients'   => 'Alcohol Denat., Aqua/Water, Parfum/Fragrance, Linalool, Limonene, Alpha-Isomethyl Ionone, Cinnamyl Alcohol, Eugenol, Coumarin, Benzyl Benzoate, Geraniol, Citronellol, Farnesol.',
            ],
            [
                'slug'          => 'myslf',
                'name'          => 'MYSLF',
                'concentration' => 'Eau de Parfum',
                'family'        => 'Woody Oriental',
                'description'   => 'Bergamot, orange blossom & a bold woody signature.',
                'story'         => 'MYSLF is more than a fragrance — it is a declaration. Crafted for a generation that writes its own rules, MYSLF layers fresh bergamot and spiced cardamom over a blooming orange blossom heart, then anchors everything in labdanum musk and cedarwood. Wear it as an act of self-definition.',
                'image_key'     => 'myslf',
                'base_price'    => 5200,
                'stock'         => 0,
                'available'     => true,
                'sizes'         => json_encode([
                    ['ml' => 60, 'price' => 5200],
                    ['ml' => 100, 'price' => 12500],
                ]),
                'notes_top'     => 'Bergamot, Cardamom',
                'notes_heart'   => 'Orange Blossom',
                'notes_base'    => 'Labdanum, Musk, Cedarwood',
                'ingredients'   => 'Alcohol Denat., Aqua/Water, Parfum/Fragrance, Limonene, Linalool, Alpha-Isomethyl Ionone, Citral, Eugenol, Geraniol, Coumarin, Benzyl Benzoate, Citronellol.',
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
