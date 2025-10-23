class Coordinates {
  constructor(latitude, longitude) {
    this.latitude = latitude;
    this.longitude = longitude;
  }

  static fromObject({ latitude, longitude }) {
    return new Coordinates(latitude, longitude);
  }

  toJSON() {
    return {
      latitude: this.latitude,
      longitude: this.longitude
    };
  }

  isValid() {
    return (
      typeof this.latitude === 'number' &&
      typeof this.longitude === 'number' &&
      this.latitude >= -90 &&
      this.latitude <= 90 &&
      this.longitude >= -180 &&
      this.longitude <= 180
    );
  }
}

module.exports = Coordinates;
