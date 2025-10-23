const { DataTypes } = require('sequelize');

const AnalyticsEventModel = (sequelize) => {
  return sequelize.define('AnalyticsEvent', {
    id: {
      field: 'id',
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      comment: 'Unique identifier for the analytics event'
    },
    sessionId: {
      field: 'session_id',
      type: DataTypes.STRING,
      allowNull: false,
      comment: 'Session identifier to group related events'
    },
    userId: {
      field: 'user_id',
      type: DataTypes.STRING,
      allowNull: true,
      comment: 'User identifier if available'
    },
    eventType: {
      field: 'event_type',
      type: DataTypes.ENUM('page_view', 'click', 'scroll', 'exit'),
      allowNull: false,
      comment: 'Type of analytics event tracked'
    },
    pageUrl: {
      field: 'page_url',
      type: DataTypes.TEXT,
      allowNull: false,
      comment: 'URL of the page where the event occurred'
    },
    referrer: {
      field: 'referrer',
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'URL of the referring page'
    },
    userAgent: {
      field: 'user_agent',
      type: DataTypes.TEXT,
      allowNull: false,
      comment: 'User agent string from the browser'
    },
    ipAddress: {
      field: 'ip_address',
      type: DataTypes.INET,
      allowNull: false,
      comment: 'IP address of the visitor'
    },
    latitude: {
      field: 'latitude',
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
      comment: 'Latitude coordinate of visitor location'
    },
    longitude: {
      field: 'longitude',
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
      comment: 'Longitude coordinate of visitor location'
    },
    deviceType: {
      field: 'device_type',
      type: DataTypes.ENUM('desktop', 'mobile', 'tablet'),
      allowNull: false,
      comment: 'Type of device used to access the website'
    },
    operatingSystem: {
      field: 'operating_system',
      type: DataTypes.STRING,
      allowNull: false,
      comment: 'Operating system of the visitor device'
    },
    browser: {
      field: 'browser',
      type: DataTypes.STRING,
      allowNull: false,
      comment: 'Browser used by the visitor'
    },
    loadTime: {
      field: 'load_time',
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Page load time in milliseconds'
    },
    bounceRate: {
      field: 'bounce_rate',
      type: DataTypes.DECIMAL(3, 2),
      allowNull: true,
      comment: 'Bounce rate for the session (0.00 to 1.00)'
    },
    timestamp: {
      field: 'timestamp',
      type: DataTypes.DATE,
      allowNull: false,
      comment: 'Timestamp when the event occurred'
    },
    createdAt: {
      field: 'created_at',
      type: DataTypes.DATE,
      allowNull: false,
      comment: 'Timestamp when the event was created'
    },
    updatedAt: {
      field: 'updated_at',
      type: DataTypes.DATE,
      allowNull: false,
      comment: 'Timestamp when the event was updated'
    }
  }, {
    tableName: 'analytics_events',
    timestamps: true,
    indexes: [
      {
        fields: ['session_id']
      },
      {
        fields: ['timestamp']
      },
      {
        fields: ['event_type']
      },
      {
        fields: ['device_type']
      },
      {
        fields: ['latitude', 'longitude']
      }
    ],
    comment: 'Table storing website analytics events and visitor data'
  });
};

module.exports = AnalyticsEventModel;
