class HealthController {
  static async health(req, res) {
    return res.json({ status: 'ok' });
  }
}
module.exports = HealthController;