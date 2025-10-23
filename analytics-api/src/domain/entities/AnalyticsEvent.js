class AnalyticsEvent {
  constructor({
    id,
    sessionId,
    userId,
    eventType,
    pageUrl,
    referrer,
    userAgent,
    ipAddress,
    coordinates,
    deviceType,
    operatingSystem,
    browser,
    loadTime,
    bounceRate,
    timestamp,
    createdAt,
    updatedAt
  }) {
    this.id = id;
    this.sessionId = sessionId;
    this.userId = userId;
    this.eventType = eventType;
    this.pageUrl = pageUrl;
    this.referrer = referrer;
    this.userAgent = userAgent;
    this.ipAddress = ipAddress;
    this.coordinates = coordinates;
    this.deviceType = deviceType;
    this.operatingSystem = operatingSystem;
    this.browser = browser;
    this.loadTime = loadTime;
    this.bounceRate = bounceRate;
    this.timestamp = timestamp;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static create(data) {
    return new AnalyticsEvent({
      ...data,
      timestamp: data.timestamp || new Date(),
      createdAt: data.createdAt || new Date(),
      updatedAt: data.updatedAt || new Date()
    });
  }

  update(data) {
    Object.assign(this, data);
    this.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      sessionId: this.sessionId,
      userId: this.userId,
      eventType: this.eventType,
      pageUrl: this.pageUrl,
      referrer: this.referrer,
      userAgent: this.userAgent,
      ipAddress: this.ipAddress,
      coordinates: this.coordinates,
      deviceType: this.deviceType,
      operatingSystem: this.operatingSystem,
      browser: this.browser,
      loadTime: this.loadTime,
      bounceRate: this.bounceRate,
      timestamp: this.timestamp,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = AnalyticsEvent;
