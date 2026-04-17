<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ActivityLog extends Model
{
    protected $table = 'activity_logs';

    protected $fillable = ['type', 'message', 'actor', 'ip'];

    /**
     * Quick helper to write a log from anywhere.
     *
     * Usage:
     *   ActivityLog::write('order', 'Order #1042 marked as shipped', 'admin@store.com');
     *   ActivityLog::write('error', 'Payment failed for order #1043');
     */
    public static function write(string $type, string $message, ?string $actor = null, ?string $ip = null): void
    {
        static::create([
            'type'    => $type,
            'message' => $message,
            'actor'   => $actor,
            'ip'      => $ip ?? request()->ip(),
        ]);
    }
}
