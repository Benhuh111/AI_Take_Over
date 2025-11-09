package org.example.api;

public class Project {
    private Long id;
    private String title;
    private String category;
    private int year;
    private int impact; // 1-10
    private String description;
    private String imageUrl;

    public Project() {}

    public Project(Long id, String title, String category, int year, int impact, String description, String imageUrl) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.year = year;
        this.impact = impact;
        this.description = description;
        this.imageUrl = imageUrl;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public int getYear() { return year; }
    public void setYear(int year) { this.year = year; }

    public int getImpact() { return impact; }
    public void setImpact(int impact) { this.impact = impact; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
