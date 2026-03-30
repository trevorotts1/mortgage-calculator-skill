#!/usr/bin/env python3
"""Mortgage Calculator — Config Generator

Reads an interview answers JSON file and writes config.json into site/src/.
Fills in defaults for any missing optional fields.

Usage:
    python3 generate-config.py <answers.json>

Exits 0 on success, 1 on failure.
"""

import json
import os
import sys

DEFAULTS = {
    "lender_name": "",
    "tagline": "Making homeownership possible",
    "logo_url": "",
    "hero_image_url": "",
    "primary_color": "#1a73e8",
    "secondary_color": "#34a853",
    "phone": "",
    "email": "",
    "address": "",
    "nmls_number": "",
    "state_license": "",
    "default_loan_amount": 350000,
    "min_loan_amount": 50000,
    "max_loan_amount": 2000000,
    "default_interest_rate": 6.5,
    "default_loan_term": 30,
    "loan_term_options": [15, 20, 30],
    "default_down_payment_pct": 20,
    "default_property_tax": 4000,
    "default_insurance": 1500,
    "default_hoa": 0,
    "default_pmi_pct": 0.5,
    "page_title": "",
    "meta_description": "",
    "service_area": "your area",
    "properties": [],
    "testimonials": [],
}

REQUIRED_FIELDS = [
    "lender_name",
    "phone",
    "email",
    "nmls_number",
]

PROPERTY_DEFAULTS = {
    "title": "",
    "price": 0,
    "address": "",
    "bedrooms": 0,
    "bathrooms": 0,
    "sqft": 0,
    "image_url": "",
    "description": "",
    "listing_url": "",
}

TESTIMONIAL_DEFAULTS = {
    "name": "",
    "quote": "",
    "rating": 5,
    "photo_url": "",
    "loan_type": "",
}


def merge_with_defaults(answers: dict) -> dict:
    """Merge interview answers with defaults, filling in missing optional fields."""
    config = {}
    for key, default_value in DEFAULTS.items():
        value = answers.get(key, default_value)
        # If the value is None or empty string and we have a default, use default
        if value is None or (isinstance(value, str) and value.strip() == ""):
            if default_value != "" and default_value is not None:
                value = default_value
        config[key] = value
    return config


def normalize_properties(properties: list) -> list:
    """Normalize property entries with defaults."""
    result = []
    for prop in properties[:6]:  # Max 6 properties
        normalized = {}
        for key, default in PROPERTY_DEFAULTS.items():
            val = prop.get(key, default)
            if val is None:
                val = default
            normalized[key] = val
        result.append(normalized)
    return result


def normalize_testimonials(testimonials: list) -> list:
    """Normalize testimonial entries with defaults."""
    result = []
    for test in testimonials[:6]:  # Max 6 testimonials
        normalized = {}
        for key, default in TESTIMONIAL_DEFAULTS.items():
            val = test.get(key, default)
            if val is None:
                val = default
            normalized[key] = val
        result.append(normalized)
    return result


def generate_page_title(config: dict) -> str:
    """Generate page title if not provided."""
    if config.get("page_title"):
        return config["page_title"]
    name = config.get("lender_name", "Mortgage")
    return f"{name} — Mortgage Calculator"


def generate_meta_description(config: dict) -> str:
    """Generate meta description if not provided."""
    if config.get("meta_description"):
        return config["meta_description"]
    name = config.get("lender_name", "us")
    return (
        f"Calculate your monthly mortgage payment with {name}. "
        "Free, easy-to-use mortgage calculator with real-time rates."
    )


def main():
    if len(sys.argv) < 2:
        print("ERROR: No input file provided.")
        print("Usage: python3 generate-config.py <answers.json>")
        sys.exit(1)

    answers_path = sys.argv[1]

    # Read answers file
    try:
        with open(answers_path, "r") as f:
            answers = json.load(f)
    except FileNotFoundError:
        print(f"ERROR: File not found: {answers_path}")
        sys.exit(1)
    except json.JSONDecodeError as e:
        print(f"ERROR: Invalid JSON in {answers_path}: {e}")
        sys.exit(1)

    # Validate required fields
    missing = [f for f in REQUIRED_FIELDS if not answers.get(f)]
    if missing:
        print(f"ERROR: Missing required fields: {', '.join(missing)}")
        sys.exit(1)

    # Build config
    config = merge_with_defaults(answers)

    # Generate SEO fields
    config["page_title"] = generate_page_title(config)
    config["meta_description"] = generate_meta_description(config)

    # Normalize properties and testimonials
    config["properties"] = normalize_properties(answers.get("properties", []))
    config["testimonials"] = normalize_testimonials(answers.get("testimonials", []))

    # Ensure loan_term_options is a list
    if isinstance(config.get("loan_term_options"), str):
        config["loan_term_options"] = [
            int(x.strip()) for x in config["loan_term_options"].split(",") if x.strip()
        ]

    # Write config.json
    script_dir = os.path.dirname(os.path.abspath(__file__))
    config_path = os.path.join(script_dir, "..", "site", "src", "config.json")
    config_path = os.path.normpath(config_path)

    # Ensure directory exists
    os.makedirs(os.path.dirname(config_path), exist_ok=True)

    try:
        with open(config_path, "w") as f:
            json.dump(config, f, indent=2)
            f.write("\n")
    except IOError as e:
        print(f"ERROR: Could not write config.json: {e}")
        sys.exit(1)

    print("Config generated successfully")
    sys.exit(0)


if __name__ == "__main__":
    main()
