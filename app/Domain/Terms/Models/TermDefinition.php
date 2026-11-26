<?php
namespace App\Domain\Terms\Models;

use App\Domain\Sources\Models\SourceEdition;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TermDefinition extends Model
{
    protected $fillable = [
        'term_id',
        'language_code',
        'definition',
        'source_edition_id',
        'page_reference',
        'clause_reference',
        'is_preferred',
        'editorial_note',
        'created_by',
        'updated_by',
    ];

    protected function casts(): array
    {
        return [
            'is_preferred' => 'boolean',
        ];
    }

    public function term(): BelongsTo
    {
        return $this->belongsTo(Term::class, 'term_id');
    }

    public function sourceEdition(): BelongsTo
    {
        return $this->belongsTo(SourceEdition::class, 'source_edition_id');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(\App\Models\User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(\App\Models\User::class, 'updated_by');
    }
}
