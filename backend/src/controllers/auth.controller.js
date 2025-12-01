import * as authService from '../services/auth.service.js';
import { ok, err } from '../utils/apiResponse.js';

export async function register(req, res) {
  try {
    const payload = req.body;
    const user = await authService.registerUser(payload);
    res.json(ok({ user }));
  } catch (e) {
    res.status(400).json(err(e.message));
  }
}

export async function login(req, res) {
  try {
    const { username, password } = req.body;
    const data = await authService.loginUser({ username, password });
    res.json(ok(data));
  } catch (e) {
    res.status(400).json(err(e.message));
  }
}
