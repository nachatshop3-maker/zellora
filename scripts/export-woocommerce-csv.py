#!/usr/bin/env python3
"""Turn data/products.json into a WooCommerce product-import CSV.

Run from the repo root: python3 scripts/export-woocommerce-csv.py
Writes docs/woocommerce-products-import.csv. Re-run any time products.json
changes, then re-import in WooCommerce (Products > Import) to refresh the
store — matching by SKU, so it updates existing products instead of
duplicating them.

Column names and the attribute/category approach are explained in
docs/MIGRATION.md, section 6.
"""
import csv
import json
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_JSON = REPO_ROOT / "data" / "products.json"
OUT_CSV = REPO_ROOT / "docs" / "woocommerce-products-import.csv"

# The live site's current domain — used to build full image URLs, since
# WooCommerce's CSV importer downloads each image from a URL rather than
# reading a local file. If the site has since moved, regenerate this file
# with the new domain (or upload the images to WordPress's media library
# first and paste those URLs in instead).
SITE_BASE_URL = "https://zellora-n2vb.vercel.app"

ROOM_LABELS = {
    "salon": "Salon",
    "chambre": "Chambre",
    "salle-a-manger": "Salle à manger",
    "decoration": "Décoration",
    "luminaires": "Luminaires",
}
COLLECTION_LABELS = {
    "moderne": "Moderne",
    "traditionnel": "Traditionnel",
    "fusion": "Fusion",
}

CSV_COLUMNS = [
    "Type", "SKU", "Name", "Published", "Is featured?", "Visibility in catalog",
    "Short description", "Description", "In stock?", "Regular price", "Sale price",
    "Categories", "Tags", "Images",
    "Attribute 1 name", "Attribute 1 value(s)", "Attribute 1 visible", "Attribute 1 global",
    "Attribute 2 name", "Attribute 2 value(s)", "Attribute 2 visible", "Attribute 2 global",
    "Attribute 3 name", "Attribute 3 value(s)", "Attribute 3 visible", "Attribute 3 global",
    "Attribute 4 name", "Attribute 4 value(s)", "Attribute 4 visible", "Attribute 4 global",
    "Attribute 5 name", "Attribute 5 value(s)", "Attribute 5 visible", "Attribute 5 global",
]


def attribute_value(text):
    # WooCommerce's CSV format uses a comma to separate MULTIPLE values of one
    # attribute (e.g. "Rouge, Bleu" = two choices). Zellora's own text fields
    # are single values that sometimes just contain a real comma mid-sentence
    # (e.g. "Tissu bouclé ivoire, structure bois massif") — swap it for a
    # semicolon so WooCommerce doesn't split one sentence into two options.
    return (text or "").replace(",", ";")


def row_for(product):
    row = {
        "Type": "simple",
        "SKU": product["slug"],
        "Name": product["name_fr"],
        "Published": "1",
        "Is featured?": "1" if product.get("featured") else "0",
        "Visibility in catalog": "visible",
        "Short description": "",
        "Description": product.get("desc_fr", ""),
        "In stock?": "0" if product.get("in_stock") is False else "1",
        "Regular price": product.get("old_price") or product["price"],
        "Sale price": product["price"] if product.get("old_price") else "",
        "Categories": ROOM_LABELS.get(product.get("room"), product.get("room", "")),
        "Tags": COLLECTION_LABELS.get(product.get("collection"), product.get("collection", "")),
        "Images": f"{SITE_BASE_URL}/{product['image']}" if product.get("image") else "",
    }

    attributes = [
        ("Dimensions", product.get("dims", "")),
        ("Matière", product.get("material_fr", "")),
        ("Entretien", product.get("care_fr", "")),
        ("Origine", product.get("origin_fr", "")),
    ]
    # Zellora's "variants" are display-only colour/size swatches — there is no
    # separate price or stock per variant in the source data, so they become
    # one more informational attribute rather than real WooCommerce
    # variations. A future developer who wants them individually purchasable
    # (their own price/stock each) needs to add that data first; this CSV
    # intentionally doesn't invent it.
    if product.get("variants"):
        labels = "; ".join(v["label_fr"] for v in product["variants"])
        attributes.append(("Variante", labels))

    for i in range(1, 6):
        if i <= len(attributes):
            name, value = attributes[i - 1]
            row[f"Attribute {i} name"] = name
            row[f"Attribute {i} value(s)"] = attribute_value(value)
            row[f"Attribute {i} visible"] = "1"
            row[f"Attribute {i} global"] = "0"
        else:
            row[f"Attribute {i} name"] = ""
            row[f"Attribute {i} value(s)"] = ""
            row[f"Attribute {i} visible"] = ""
            row[f"Attribute {i} global"] = ""

    return row


def main():
    products = json.loads(PRODUCTS_JSON.read_text(encoding="utf-8"))
    OUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=CSV_COLUMNS)
        writer.writeheader()
        for product in products:
            writer.writerow(row_for(product))
    print(f"Wrote {len(products)} products to {OUT_CSV.relative_to(REPO_ROOT)}")


if __name__ == "__main__":
    main()
